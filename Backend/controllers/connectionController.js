import connectionModel from "../models/connectionModel.js";
import messageModel from "../models/messageModel.js";

export const sendConnectionRequest = async (req, res) => {
  try {
    const sender = req.user._id;
    const { receiver, message } = req.body;

    if (sender.toString() === receiver) {
      return res.status(400).json({
        success: false,
        message: "You cannot connect with yourself",
      });
    }

    const existing = await connectionModel.findOne({
      sender,
      receiver,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Request already sent",
      });
    }

    const connection = await connectionModel.create({
      sender,
      receiver,
      message: message || "",
      status: "PENDING",
    });

    res.status(200).json({
      success: true,
      message: "Connection request sent",
      data: connection,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const acceptConnectionRequest = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    const userId = req.user._id;
    const { connectionId } = req.body;

    const request = await connectionModel.findById(connectionId);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Connection not found",
      });
    }
    console.log(request.receiver.toString());
    console.log(userId.toString());
    if (request.receiver.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    request.status = "ACCEPTED";
    await request.save();

    res.status(200).json({
      success: true,
      message: "Connection accepted",
      data: request,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const rejectConnectionRequest = async (req, res) => {
  try {
    const userId = req.user._id;
    const { connectionId } = req.body;

    const request = await connectionModel.findById(connectionId);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Connection not found",
      });
    }

    if (request.receiver.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    request.status = "REJECTED";
    await request.save();

    res.status(200).json({
      success: true,
      message: "Connection rejected",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPendingRequests = async (req, res) => {
  try {
    const userId = req.user._id;
    console.log("user Id :", userId);

    const requests = await connectionModel
      .find({
        receiver: userId, // ✅ FIXED SPELLING
        status: "PENDING",
      })
      .populate("sender", "username profilePic bio");

    res.status(200).json({
      success: true,
      data: requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// export const getMyConnections = async (req, res) => {
//   try {
//     const userId = req.user._id;

//     const connections = await connectionModel
//       .find({
//         status: "ACCEPTED",
//         $or: [{ sender: userId }, { receiver: userId }],
//       })
//       .populate("sender receiver", "username profilePic");

//     res.status(200).json({
//       success: true,
//       data: connections,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const sendMessage = async (req, res) => {
//   try {
//     const sender = req.user._id;
//     const { receiver, text } = req.body;

//     const connection = await connectionModel.findOne({
//       status: "ACCEPTED",
//       $or: [
//         { sender, receiver },
//         { sender: receiver, receiver: sender },
//       ],
//     });

//     if (!connection) {
//       return res.status(403).json({
//         success: false,
//         message: "You are not connected",
//       });
//     }

//     connection.message = text; // optional latest message store
//     await connection.save();

//     res.status(200).json({
//       success: true,
//       message: "Message sent",
//       data: {
//         sender,
//         receiver,
//         text,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getMessages = async (req, res) => {
//   try {
//     const userId = req.user._id;
//     const { userId: otherUser } = req.params;

//     const connection = await connectionModel.findOne({
//       status: "ACCEPTED",
//       $or: [
//         { sender: userId, receiver: otherUser },
//         { sender: otherUser, receiver: userId },
//       ],
//     });

//     if (!connection) {
//       return res.status(403).json({
//         success: false,
//         message: "No connection found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: {
//         lastMessage: connection.message,
//         connectionId: connection._id,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

export const deleteMessage = async (req, res) => {
  try {
    const { connectionId } = req.body;

    await connectionModel.findByIdAndUpdate(connectionId, {
      message: "",
    });

    res.status(200).json({
      success: true,
      message: "Message deleted",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



export const sendMessage = async (req, res) => {
  try {
    const sender = req.user._id;
    const { receiver, text } = req.body;

    const connection = await connectionModel.findOne({
      status: "ACCEPTED",
      $or: [
        { sender, receiver },
        { sender: receiver, receiver: sender },
      ],
    });

    if (!connection) {
      return res.status(403).json({
        success: false,
        message: "You are not connected",
      });
    }

    const message = await messageModel.create({
      sender,
      receiver,
      text,
    });

    res.status(201).json({
      success: true,
      data: message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getMessages = async (req, res) => {
  try {
    const userId = req.user._id;
    const { userId: otherUser } = req.params;

    const messages = await messageModel
      .find({
        $or: [
          { sender: userId, receiver: otherUser },
          { sender: otherUser, receiver: userId },
        ],
      })
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMyConnections = async (req, res) => {
  try {
    const userId = req.user._id;

    const connections = await connectionModel
      .find({
        status: "ACCEPTED",
        $or: [{ sender: userId }, { receiver: userId }],
      })
      .populate("sender receiver", "username profilePic");

      console.log("connections :",connections)
    res.status(200).json({
      success: true,
      data: connections,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};