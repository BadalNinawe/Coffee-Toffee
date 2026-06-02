import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import connectionModel from "../models/connectionModel.js";
import supportModel from "../models/supportModel.js";

import updateModel from "../models/updatesModel.js";


import commentsModel from "../models/commentModel.js";


const generateTokenAndCookie = (userId, res) => {
  const token = jwt.sign(
    {
      id: userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return token;
};

export const signup = async (req, res) => {
  try {
    const { fullName, username, email, password, role } = req.body;

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      username,
      email,
      password: hashedPassword,
      role: role || "creator",
    });

    const tkn = generateTokenAndCookie(user._id, res);

    res.status(201).json({
      success: true,
      message: "Signup Successful",
      user: {
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      tkn,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    // Compare Password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const tkn = generateTokenAndCookie(user._id, res);

    res.status(200).json({
      success: true,
      message: "Login Successful",
      user: {
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      tkn,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const logout = async (req, res) => {
  try {
    res.cookie("token", "", {
      maxAge: 0,
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    });

    res.status(200).json({
      success: true,
      message: "Logout Successful",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (req.body.fullName || req.body.email || req.body.password) {
      return res.status(400).json({
        message: "fullName, email, password cannot be updated here",
      });
    }
    const allowedFields = ["username", "bio", "theme"];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    });

    if (req.body.socialLinks) {
      const socialLinks =
        typeof req.body.socialLinks === "string"
          ? JSON.parse(req.body.socialLinks)
          : req.body.socialLinks;

      user.socialLinks = {
        ...user.socialLinks,
        ...socialLinks,
      };
    }

    if (req.files?.profilePic?.[0]) {
      user.profilePic = `/uploads/${req.files.profilePic[0].filename}`;
    }

    if (req.files?.coverImage?.[0]) {
      user.coverImage = `/uploads/${req.files.coverImage[0].filename}`;
    }

    if (req.body.badges !== undefined) {
      try {
        const badges =
          typeof req.body.badges === "string"
            ? JSON.parse(req.body.badges)
            : req.body.badges;

        if (Array.isArray(badges)) {
          user.badges = badges.map((b) => (typeof b === "string" ? b : b.name));
        }
      } catch (err) {
        return res.status(400).json({
          message: "Invalid badges format",
        });
      }
    }

    if (req.body.achievements !== undefined) {
      try {
        const achievements =
          typeof req.body.achievements === "string"
            ? JSON.parse(req.body.achievements)
            : req.body.achievements;

        if (Array.isArray(achievements)) {
          user.achievements = achievements;
        }
      } catch (err) {
        return res.status(400).json({
          message: "Invalid achievements format",
        });
      }
    }

    await user.save();
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user",
      error: error.message,
    });
  }
};

const getCreatorSupportCount = async (id) => {
  try {
    const result = await supportModel.aggregate([
      {
        $match: {
          creator: id,
          paymentStatus: "SUCCESS",
        },
      },
      {
        $group: {
          _id: "$supporter", // unique supporters
        },
      },
      {
        $count: "totalSupporters",
      },
    ]);

    return result.length > 0 ? result[0].totalSupporters : 0;
  } catch (error) {
    console.error("Support count error:", error.message);
    return 0;
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.user._id },
    }).select("-password");

    const connections = await connectionModel.find({
      $or: [{ sender: req.user._id }, { receiver: req.user._id }],
    });

    const connectionMap = {};

    connections.forEach((conn) => {
      const otherUserId =
        conn.sender.toString() === req.user._id.toString()
          ? conn.receiver.toString()
          : conn.sender.toString();

      connectionMap[otherUserId] = conn.status;
    });

    // ✅ FETCH SUPPORT DATA
    const supports = await supportModel.find({
      paymentStatus: "SUCCESS",
    });

    const supportMap = {};

    supports.forEach((s) => {
      const creatorId = s.creator.toString();

      if (!supportMap[creatorId]) {
        supportMap[creatorId] = {
          totalSupportAmount: 0,
          supporters: [],
        };
      }

      supportMap[creatorId].totalSupportAmount += s.amount || 0;

      supportMap[creatorId].supporters.push({
        supporterId: s.supporter,
        amount: s.amount,
        message: s.message || "",
        createdAt: s.createdAt,
      });
    });

    const usersWithSupport = await Promise.all(
      users.map(async (user) => {
        const supportCount = await getCreatorSupportCount(user._id);

        const supportInfo = supportMap[user._id.toString()] || {
          totalSupportAmount: 0,
          supporters: [],
        };

        return {
          ...user.toObject(),
          supportersCount: supportCount,
          totalSupportAmount: supportInfo.totalSupportAmount,
          supportersList: supportInfo.supporters, // ⭐ NEW FIELD
          connectionStatus: connectionMap[user._id.toString()] || "NONE",
        };
      }),
    );

    res.status(200).json({
      success: true,
      count: usersWithSupport.length,
      users: usersWithSupport,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getCreatorAnalytics = async (req, res) => {
  try {
    const creatorId = req.user._id;

    // Total Supporters
    const totalSupporters = await supportModel.distinct("supporter", {
      creator: creatorId,
      paymentStatus: "SUCCESS",
    });

    // Total Support Amount
    const supportAmount = await supportModel.aggregate([
      {
        $match: {
          creator: creatorId,
          paymentStatus: "SUCCESS",
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    // Connections
    const totalConnections = await connectionModel.countDocuments({
      status: "ACCEPTED",
      $or: [{ sender: creatorId }, { receiver: creatorId }],
    });

    // Pending Requests
    const pendingRequests = await connectionModel.countDocuments({
      receiver: creatorId,
      status: "PENDING",
    });

    // Updates
    const updates = await updateModel.find({
      creator: creatorId,
    });

    const totalPosts = updates.length;

    const totalLikes = updates.reduce(
      (sum, post) => sum + post.likes.length,
      0,
    );

    const totalViews = updates.reduce((sum, post) => sum + post.viewsCount, 0);

    const totalComments = await commentsModel.countDocuments({
      update: {
        $in: updates.map((u) => u._id),
      },
    });

    // Recent Supports
    const recentSupports = await supportModel
      .find({
        creator: creatorId,
        paymentStatus: "SUCCESS",
      })
      .populate("supporter", "username profilePic")
      .sort({ createdAt: -1 })
      .limit(5);

    // Top Supporters
    const topSupporters = await supportModel.aggregate([
      {
        $match: {
          creator: creatorId,
          paymentStatus: "SUCCESS",
        },
      },
      {
        $group: {
          _id: "$supporter",
          totalAmount: {
            $sum: "$amount",
          },
          count: {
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
        $limit: 5,
      },
    ]);

    // Monthly Support Chart
    const monthlySupport = await supportModel.aggregate([
      {
        $match: {
          creator: creatorId,
          paymentStatus: "SUCCESS",
        },
      },
      {
        $group: {
          _id: {
            month: {
              $month: "$createdAt",
            },
            year: {
              $year: "$createdAt",
            },
          },
          totalAmount: {
            $sum: "$amount",
          },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalSupporters: totalSupporters.length,
        totalSupportAmount: supportAmount[0]?.total || 0,
        totalConnections,
        pendingRequests,
        totalPosts,
        totalComments,
        totalLikes,
        totalViews,
        recentSupports,
        topSupporters,
        monthlySupport,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// export const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find({
//       _id: { $ne: req.user._id }
//     }).select("-password");

//     const connections = await connectionModel.find({
//       $or: [
//         { sender: req.user._id },
//         { receiver: req.user._id },
//       ],
//     });

//     const connectionMap = {};

//     connections.forEach((conn) => {
//       const otherUserId =
//         conn.sender.toString() === req.user._id.toString()
//           ? conn.receiver.toString()
//           : conn.sender.toString();

//       connectionMap[otherUserId] = conn.status;
//     });

//     const usersWithSupport = await Promise.all(
//       users.map(async (user) => {
//         const supportCount = await getCreatorSupportCount(user._id);

//         return {
//           ...user.toObject(),
//           supportersCount: supportCount,
//           connectionStatus: connectionMap[user._id.toString()] || "NONE",
//         };
//       })
//     );

//     res.status(200).json({
//       success: true,
//       count: usersWithSupport.length,
//       users: usersWithSupport,
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// };

// export const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find().select("-password");

//     const usersWithSupport = await Promise.all(
//       users.map(async (user) => {
//         const supportCount = await getCreatorSupportCount(user._id);

//         return {
//           ...user.toObject(),
//           supportersCount: supportCount, // 🔥 overwrite correct value
//         };
//       })
//     );

//     res.status(200).json({
//       success: true,
//       count: usersWithSupport.length,
//       users: usersWithSupport,
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// };
