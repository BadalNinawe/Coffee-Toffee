import mongoose from "mongoose";
import crypto from "crypto";
import razorpay from "../middleware/razorpay.js";
import supportModel from "../models/supportModel.js";
import User from "../models/userModel.js";

export const getAllSupporters = async (req, res) => {
  try {
    const supporters = await supportModel.aggregate([
      {
        $match: {
          paymentStatus: "SUCCESS",
        },
      },

      {
        $group: {
          _id: "$supporter",

          totalAmount: {
            $sum: "$amount",
          },

          totalTransactions: {
            $sum: 1,
          },

          creatorsSupported: {
            $addToSet: "$creator",
          },

          lastContribution: {
            $max: "$createdAt",
          },
        },
      },

      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "supporter",
        },
      },

      {
        $unwind: "$supporter",
      },

      {
        $project: {
          _id: "$supporter._id",

          name: "$supporter.name",
          username: "$supporter.username",
          email: "$supporter.email",
          profilePicture: "$supporter.profilePic",

          totalAmount: 1,
          totalTransactions: 1,

          totalCreatorsSupported: {
            $size: "$creatorsSupported",
          },

          lastContribution: 1,
        },
      },

      {
        $sort: {
          totalAmount: -1,
        },
      },
    ]);

    const stats = await supportModel.aggregate([
      {
        $match: {
          paymentStatus: "SUCCESS",
        },
      },
      {
        $group: {
          _id: null,
          totalAmount: {
            $sum: "$amount",
          },
          totalTransactions: {
            $sum: 1,
          },
          supporters: {
            $addToSet: "$supporter",
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalAmount: 1,
          totalTransactions: 1,
          totalSupporters: {
            $size: "$supporters",
          },
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      stats: stats[0] || {
        totalAmount: 0,
        totalTransactions: 0,
        totalSupporters: 0,
      },
      count: supporters.length,
      supporters,
    });
  } catch (error) {
    console.error("getAllSupporters:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createPayment = async (req, res) => {
  try {
    const { creatorId, amount, message, isAnonymous } = req.body;

    console.log("BODY:", req.body);

    if (!creatorId || !amount) {
      return res.status(400).json({
        success: false,
        message: "creatorId and amount are required",
      });
    }

    const parsedAmount = Number(amount);

    if (isNaN(parsedAmount)) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount",
      });
    }

    const options = {
      amount: parsedAmount * 100,
      currency: "INR",
      receipt: `support_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    const support = await supportModel.create({
      creator: creatorId,
      supporter: req.user._id,
      amount: parsedAmount,
      message: message || "",
      isAnonymous: isAnonymous || false,
      razorpayOrderId: order.id,
      paymentStatus: "PENDING",
    });

    await User.findByIdAndUpdate(
      creatorId,
      {
        $inc: {
          supportersCount: 1,
          totalSupportAmount: parsedAmount,
        },
      },
      { new: true },
    );

    return res.status(200).json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
      order,
      supportId: support._id,
    });
  } catch (error) {
    console.log("CREATE PAYMENT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const getMyReceivedTransactions = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);

    const data = await supportModel.aggregate([
      // 1. only SUCCESS payments for me
      {
        $match: {
          creator: userId,
          paymentStatus: "SUCCESS",
        },
      },

      // 2. join supporter (USER details)
      {
        $lookup: {
          from: "users",
          localField: "supporter",
          foreignField: "_id",
          as: "supporter",
        },
      },
      {
        $unwind: "$supporter",
      },

      // 3. sort latest first
      {
        $sort: { createdAt: -1 },
      },

      // 4. reshape output (IMPORTANT)
      {
        $project: {
          _id: 1,
          amount: 1,
          currency: 1,
          message: 1,
          createdAt: 1,
          paidAt: 1,

          supporter: {
            _id: "$supporter._id",
            name: "$supporter.name",
            email: "$supporter.email",
            username: "$supporter.username",
            profilePicture: "$supporter.profilePic",
          },
        },
      },
    ]);

    // total money calculation
    const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);

    res.status(200).json({
      success: true,
      count: data.length,
      totalAmount,
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMySentTransactions = async (req, res) => {
  try {
    const userId = req.user._id;

    console.log("USER ID:", userId);

    const all = await supportModel.find({});
    console.log("ALL DATA COUNT:", all);

    const transactions = await supportModel.find({
      supporter: userId,
      paymentStatus: "SUCCESS",
    });

    console.log("MATCHED:", transactions.length);

    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    console.log("VERIFY BODY:", req.body);

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Missing payment fields",
      });
    }

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body)
      .digest("hex");

    console.log("EXPECTED:", expectedSignature);
    console.log("RECEIVED:", razorpay_signature);

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Signature mismatch",
      });
    }

    const support = await supportModel.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        paymentStatus: "SUCCESS",
        paidAt: new Date(),
      },
      { new: true },
    );

    return res.status(200).json({
      success: true,
      support,
    });
  } catch (error) {
    console.log("VERIFY ERROR:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMySupporters = async (req, res) => {
  try {
    const { creatorId, paymentStatus } = req.query;

    const supporters = await supportModel
      .find({
        creator: creatorId,
        paymentStatus: paymentStatus || "SUCCESS",
      })
      .populate("supporter", "name username profilePicture")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: supporters.length,
      supporters,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTopSupporters = async (req, res) => {
  try {
    const supporters = await supportModel.aggregate([
      {
        $match: {
          creator: req.user._id,
          paymentStatus: "SUCCESS",
        },
      },
      {
        $group: {
          _id: "$supporter",
          totalAmount: {
            $sum: "$amount",
          },
          totalSupports: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          totalAmount: -1,
        },
      },
      {
        $limit: 10,
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "supporter",
        },
      },
      {
        $unwind: "$supporter",
      },
    ]);

    res.status(200).json({
      success: true,
      supporters,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getRecentSupporters = async (req, res) => {
  try {
    const supporters = await supportModel
      .find({
        creator: req.user._id,
        paymentStatus: "SUCCESS",
      })
      .populate("supporter", "name username profilePicture")
      .sort({ paidAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      supporters,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSupportStats = async (req, res) => {
  try {
    const stats = await supportModel.aggregate([
      {
        $match: {
          creator: req.user._id,
          paymentStatus: "SUCCESS",
        },
      },
      {
        $group: {
          _id: null,
          totalRaised: {
            $sum: "$amount",
          },
          totalSupporters: {
            $addToSet: "$supporter",
          },
          totalDonations: {
            $sum: 1,
          },
        },
      },
    ]);

    const data = stats[0] || {
      totalRaised: 0,
      totalSupporters: [],
      totalDonations: 0,
    };

    res.status(200).json({
      success: true,
      totalRaised: data.totalRaised,
      totalSupporters: data.totalSupporters.length,
      totalDonations: data.totalDonations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSupportHistory = async (req, res) => {
  try {
    const history = await supportModel
      .find({
        supporter: req.user._id,
        paymentStatus: "SUCCESS",
      })
      .populate("creator", "name username profilePicture")
      .sort({ paidAt: -1 });

    res.status(200).json({
      success: true,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMonthlyStats = async (req, res) => {
  try {
    const startOfLastMonth = new Date(
      new Date().getFullYear(),
      new Date().getMonth() - 1,
      1,
    );

    const endOfLastMonth = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      0,
      23,
      59,
      59,
      999,
    );

    const stats = await supportModel.aggregate([
      {
        $match: {
          paymentStatus: "SUCCESS",
          paidAt: {
            $gte: startOfLastMonth,
            $lte: endOfLastMonth,
          },
        },
      },
      {
        $group: {
          _id: null,

          // Total money contributed
          totalAmount: {
            $sum: "$amount",
          },

          // Total transactions
          totalTransactions: {
            $sum: 1,
          },

          // Unique supporters
          supporters: {
            $addToSet: "$supporter",
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalAmount: 1,
          totalTransactions: 1,
          totalSupporters: {
            $size: "$supporters",
          },
        },
      },
    ]);

    const result = stats[0] || {
      totalAmount: 0,
      totalTransactions: 0,
      totalSupporters: 0,
    };

    res.status(200).json({
      success: true,
      month: startOfLastMonth.toLocaleString("default", {
        month: "long",
        year: "numeric",
      }),
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getFiveTopSupporters = async (req, res) => {
  try {
    const topSupporters = await supportModel.aggregate([
      {
        $match: {
          paymentStatus: "SUCCESS",
        },
      },

      {
        $group: {
          _id: "$supporter",

          totalContribution: {
            $sum: "$amount",
          },

          totalTransactions: {
            $sum: 1,
          },

          creators: {
            $addToSet: "$creator",
          },
        },
      },

      {
        $sort: {
          totalContribution: -1,
        },
      },

      {
        $limit: 5,
      },

      // Get Supporter Details
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "supporter",
        },
      },

      {
        $unwind: "$supporter",
      },

      // Get Supported Creator Details
      {
        $lookup: {
          from: "users",
          localField: "creators",
          foreignField: "_id",
          as: "supportedCreators",
        },
      },

      {
        $project: {
          _id: 0,

          supporterId: "$supporter._id",
          name: "$supporter.name",
          username: "$supporter.username",
          email: "$supporter.email",

          // Supporter's own image
          profilePicture: "$supporter.profilePic",

          totalContribution: 1,
          totalTransactions: 1,

          supportedCreators: {
            $map: {
              input: "$supportedCreators",
              as: "creator",
              in: {
                _id: "$$creator._id",
                name: "$$creator.name",
                username: "$$creator.username",

                // Creator image
                profilePicture: "$$creator.profilePic",
              },
            },
          },
        },
      },
    ]);

    const rankedSupporters = topSupporters.map((supporter, index) => ({
      rank: index + 1,
      ...supporter,
    }));

    return res.status(200).json({
      success: true,
      count: rankedSupporters.length,
      data: rankedSupporters,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
