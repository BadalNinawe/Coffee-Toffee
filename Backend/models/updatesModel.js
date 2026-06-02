import mongoose from "mongoose";

const pollOptionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  votes: {
    type: Number,
    default: 0,
  },
});

const updateSchema = new mongoose.Schema(
  {
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Update Type
    type: {
      type: String,
      enum: [
        "text",
        "image",
        "video",
        "poll",
        "milestone",
        "thankyou",
        "achievement",
      ],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    // Media
    imageUrl: {
      type: String,
      default: "",
    },

    videoUrl: {
      type: String,
      default: "",
    },

    // Poll Data
    pollQuestion: {
      type: String,
      default: "",
    },

    pollOptions: [pollOptionSchema],

    pollExpiresAt: {
      type: Date,
    },

    // Milestone Data
    milestoneValue: {
      type: Number,
      default: 0,
    },

    milestoneLabel: {
      type: String,
      default: "",
    },

    // Thank You Post
    thankedSupporters: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Pin Update
    isPinned: {
      type: Boolean,
      default: false,
    },

    // Visibility
    visibility: {
      type: String,
      enum: ["public", "supporters", "premium"],
      default: "public",
    },

    // Engagement
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    commentsCount: {
      type: Number,
      default: 0,
    },

    sharesCount: {
      type: Number,
      default: 0,
    },

    viewsCount: {
      type: Number,
      default: 0,
    },

    // Status
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "published",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Update", updateSchema);