import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    username: {
      type: String,
      required: true,
      unique: true,
    },
    bio: {
      type: String,
      default: "",
    },
    profilePic: {
      type: String,
      default: "https://i.pravatar.cc/150",
    },
    coverImage: {
      type: String,
      default: "",
    },
    supportersCount: {
      type: Number,
      default: 0,
    },
    totalSupportAmount: {
      type: Number,
      default: 0,
    },
    supportTiers: [
      {
        title: String,
        price: Number,
        description: String,
        emoji: String,
      },
    ],
    supportGoal: {
      title: {
        type: String,
        default: "",
      },

      targetAmount: {
        type: Number,
        default: 0,
      },

      currentAmount: {
        type: Number,
        default: 0,
      },
    },
    socialLinks: {
      github: String,
      youtube: String,
      twitter: String,
      instagram: String,
      linkedin: String,
      website: String,
    },
    badges: [String],
    achievements: [
      {
        title: String,
        description: String,
      },
    ],
    supporterWall: [
      {
        name: String,
        message: String,
        amount: Number,
      },
    ],
    verificationStatus: {
      type: String,
      enum: ["pending", "verified", "approved", "rejected"],
      default: "pending",
    },
    theme: {
      type: String,
      default: "light",
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["creator", "admin"],
      default: "creator",
    },
  },
  { timestamps: true },
);



const User = mongoose.model("User", userSchema);

export default User;
