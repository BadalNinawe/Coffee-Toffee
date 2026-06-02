import express from "express";

import {
  acceptConnectionRequest,
  deleteMessage,
  getMessages,
  getMyConnections,
  getPendingRequests,
  rejectConnectionRequest,
  sendConnectionRequest,
  sendMessage,
} from "../controllers/connectionController.js";
import isAuth from "../middleware/isAuth.js";

const router = express.Router();


router.post("/send", isAuth , sendConnectionRequest);


router.put("/accept", isAuth, acceptConnectionRequest);


router.put("/reject", isAuth, rejectConnectionRequest);


router.get("/pending", isAuth, getPendingRequests);


router.get("/my-connections", isAuth, getMyConnections);

// 📌 Send message (only if connected)
router.post("/sendMessage", isAuth, sendMessage);

// 📌 Get chat messages between two users
router.get("/getMessage/:userId", isAuth, getMessages);

// 📌 Delete last message (or clear message field)
router.delete("/delete", isAuth, deleteMessage);

export default router;
