
import commentModel from "../models/commentModel.js";
import updatesModel from "../models/updatesModel.js";

// export const createUpdate = async (req, res) => {
//   try {
//     const {
//       type,
//       title,
//       description,
//       pollQuestion,
//       pollOptions,
//       pollExpiresAt,
//       milestoneValue,
//       milestoneLabel,
//       thankedSupporters,
//       visibility,
//       status,
//     } = req.body;

//     let imageUrl = null;

//     // 📌 file handling
//     if (req.file) {
//       imageUrl = `/uploads/${req.file.filename}`;
//     }

//     let parsedPollOptions = pollOptions;

//     switch (type) {
//       // ================= IMAGE =================
//       case "image":
//         if (!req.file) {
//           return res.status(400).json({
//             message: "Image is required",
//           });
//         }
//         break;

//       // ================= VIDEO =================
//       case "video":
//         if (!req.file) {
//           return res.status(400).json({
//             message: "Video is required",
//           });
//         }
//         break;

//       // ================= POLL =================
//       case "poll": {
//         if (typeof parsedPollOptions === "string") {
//           try {
//             parsedPollOptions = JSON.parse(parsedPollOptions);
//           } catch (err) {
//             return res.status(400).json({
//               message: "Invalid pollOptions format",
//             });
//           }
//         }

//         parsedPollOptions = (parsedPollOptions || [])
//           .filter(Boolean)
//           .map((opt) => ({
//             text: opt,
//             votes: 0,
//           }));

//         if (!pollQuestion || parsedPollOptions.length < 2) {
//           return res.status(400).json({
//             message: "Poll must have question and minimum 2 options",
//           });
//         }

//         break;
//       }

//       // ================= MILESTONE =================
//       case "milestone":
//         if (!milestoneLabel || !milestoneValue) {
//           return res.status(400).json({
//             message: "Milestone label and value required",
//           });
//         }
//         break;

//       // ================= THANK YOU =================
//       case "thankyou":
//         if (
//           !thankedSupporters ||
//           thankedSupporters.length === 0
//         ) {
//           return res.status(400).json({
//             message: "Select supporters to thank",
//           });
//         }
//         break;
//     }

//     const update = await updatesModel.create({
//       creator: req.user.id,
//       type,
//       title,
//       description,
//       imageUrl,

//       // ✅ FIXED POLL DATA
//       pollQuestion,
//       pollOptions: parsedPollOptions,

//       pollExpiresAt,
//       milestoneValue,
//       milestoneLabel,
//       thankedSupporters,
//       visibility,
//       status,
//     });

//     res.status(201).json(update);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// };


export const createUpdate = async (req, res) => {
  try {
    const {
      type,
      title,
      description,
      pollQuestion,
      pollOptions,
      pollExpiresAt,
      milestoneValue,
      milestoneLabel,
      thankedSupporters,
      visibility,
      status,
    } = req.body;

    let imageUrl = null;
    let parsedPollOptions = pollOptions;

    // ================= FILE HANDLING =================
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    // ================= POLL PARSING =================
    if (type === "poll") {
      if (typeof parsedPollOptions === "string") {
        try {
          parsedPollOptions = JSON.parse(parsedPollOptions);
        } catch (err) {
          return res.status(400).json({
            message: "Invalid pollOptions format",
          });
        }
      }

      parsedPollOptions = (parsedPollOptions || [])
        .filter(Boolean)
        .map((opt) => ({
          text: opt,
          votes: 0,
        }));

      if (!pollQuestion || parsedPollOptions.length < 2) {
        return res.status(400).json({
          message: "Poll must have question and minimum 2 options",
        });
      }
    }

    // ================= VALIDATIONS =================
    if (type === "image" && !req.file) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    if (type === "video" && !req.file) {
      return res.status(400).json({
        message: "Video is required",
      });
    }

    if (type === "milestone") {
      if (!milestoneLabel || !milestoneValue) {
        return res.status(400).json({
          message: "Milestone label and value required",
        });
      }
    }

    if (type === "thankyou") {
      if (!thankedSupporters || thankedSupporters.length === 0) {
        return res.status(400).json({
          message: "Select supporters to thank",
        });
      }
    }

    // ================= CREATE UPDATE =================
    const update = await updatesModel.create({
      creator: req.user.id,
      type,
      title,
      description,

      // ✅ SINGLE FIELD FOR BOTH IMAGE & VIDEO
      imageUrl,

      pollQuestion,
      pollOptions: parsedPollOptions,

      pollExpiresAt,
      milestoneValue,
      milestoneLabel,
      thankedSupporters,
      visibility,
      status,
    });

    res.status(201).json(update);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updatePost = async (req, res) => {
  try {
    const post = await updatesModel.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (post.creator.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    const {
      type,
      title,
      description,
      pollQuestion,
      pollOptions,
      pollExpiresAt,
      milestoneValue,
      milestoneLabel,
      thankedSupporters,
      visibility,
      status,
    } = req.body;

    let imageUrl = post.imageUrl;

    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    let parsedPollOptions = pollOptions;

    if (typeof pollOptions === "string") {
      try {
        parsedPollOptions = JSON.parse(pollOptions);
      } catch (err) {
        return res.status(400).json({
          message: "Invalid pollOptions format",
        });
      }
    }

    switch (type || post.type) {
      case "image":
        if (!imageUrl) {
          return res.status(400).json({
            message: "Image is required",
          });
        }
        break;

      case "video":
        if (!imageUrl) {
          return res.status(400).json({
            message: "Video is required",
          });
        }
        break;

      case "poll":
        if (
          !pollQuestion ||
          !parsedPollOptions ||
          parsedPollOptions.length < 2
        ) {
          return res.status(400).json({
            message: "Poll must have question and minimum 2 options",
          });
        }
        break;

      case "milestone":
        if (!milestoneLabel || !milestoneValue) {
          return res.status(400).json({
            message: "Milestone label and value required",
          });
        }
        break;

      case "thankyou":
        if (!thankedSupporters || thankedSupporters.length === 0) {
          return res.status(400).json({
            message: "Select supporters to thank",
          });
        }
        break;
    }

    const updateData = {
      type: type || post.type,
      title: title ?? post.title,
      description: description ?? post.description,

      mediaUrl,

      pollQuestion: pollQuestion ?? post.pollQuestion,
      pollOptions: parsedPollOptions ?? post.pollOptions,
      pollExpiresAt: pollExpiresAt ?? post.pollExpiresAt,

      milestoneValue: milestoneValue ?? post.milestoneValue,
      milestoneLabel: milestoneLabel ?? post.milestoneLabel,

      thankedSupporters: thankedSupporters ?? post.thankedSupporters,

      visibility: visibility ?? post.visibility,
      status: status ?? post.status,
    };

    const updatedPost = await updatesModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      success: true,
      data: updatedPost,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const votePoll = async (req, res) => {
  try {
    const { updateId, optionId } = req.body;

    const update = await updatesModel.findById(updateId);

    if (!update) {
      return res.status(404).json({ message: "Update not found" });
    }

    if (update.type !== "poll") {
      return res.status(400).json({ message: "Not a poll post" });
    }

    const option = update.pollOptions.id(optionId);

    if (!option) {
      return res.status(404).json({ message: "Option not found" });
    }

    option.votes += 1;

    await update.save();

    return res.json({
      success: true,
      message: "Vote added",
      data: update, // 👈 frontend uses this
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const togglePin = async (req, res) => {
  try {
    const { updateId } = req.params;

    const update = await updatesModel.findById(updateId);

    if (!update) {
      return res.status(404).json({ message: "Not found" });
    }

    update.isPinned = !update.isPinned;

    await update.save();

    res.json({
      success: true,
      message: "Pin status updated",
      isPinned: update.isPinned,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const posts = await updatesModel
      .find()
      .populate("creator", "username email avatar profilePic") // 👈 added profilePic
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const increaseView = async (req, res) => {
  try {
    const { updateId } = req.params;

    const update = await updatesModel.findById(updateId);

    if (!update) {
      return res.status(404).json({ message: "Not found" });
    }

    update.viewsCount += 1;

    await update.save();

    res.json({
      success: true,
      views: update.viewsCount,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET: /api/posts/:id
export const getPostById = async (req, res) => {
  try {
    const post = await updatesModel.findById(req.params.id).populate(
      "creator",
      "name email avatar",
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deletePost = async (req, res) => {
  try {
    const update = await updatesModel.findById(req.params.id);

    if (!update) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (update.creator.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    await update.deleteOne();

    res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const toggleLike = async (req, res) => {
  try {
    const update = await updatesModel.findById(req.params.id);

    if (!update) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const userId = req.user.id;

    const alreadyLiked = update.likes.includes(userId);

    if (alreadyLiked) {
      update.likes.pull(userId);
    } else {
      update.likes.push(userId);
    }

    await update.save();

    res.status(200).json({
      likesCount: update.likes.length,
      liked: !alreadyLiked,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    const update = await updatesModel.findById(req.params.id);

    if (!update) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const comment = await commentModel.create({
      update: update._id,
      user: req.user.id,
      text,
    });

    update.commentsCount += 1;

    await update.save();

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getComments = async (req, res) => {
  try {
    const comments = await commentModel
      .find({
        update: req.params.id,
      })
      .populate("user", "username profilePic")
      .sort({
        createdAt: -1,
      });

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    await Comment.findByIdAndDelete(comment._id);

    await Update.findByIdAndUpdate(comment.update, {
      $inc: {
        commentsCount: -1,
      },
    });

    res.status(200).json({
      message: "Comment deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateVisibility = async (req, res) => {
  try {
    const { updateId, visibility } = req.body;

    const update = await Update.findById(updateId);

    if (!update) {
      return res.status(404).json({ message: "Not found" });
    }

    if (!["public", "supporters", "premium"].includes(visibility)) {
      return res.status(400).json({ message: "Invalid visibility" });
    }

    update.visibility = visibility;

    await update.save();

    res.json({
      success: true,
      visibility: update.visibility,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};