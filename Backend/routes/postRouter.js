import express from "express";
import isAuth from "../middleware/isAuth.js";
import { addComment, createUpdate, deleteComment, deletePost, getAllPosts, getComments, getPostById, increaseView, toggleLike, togglePin, updatePost, updateVisibility, votePoll } from "../controllers/updatesController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/post",upload.single("file"), isAuth, createUpdate);

router.get("/post",isAuth, getAllPosts);

router.get("/post/:id",isAuth, getPostById);

router.put("/post/:id",upload.single("media"), isAuth, updatePost);

router.delete("/post/:id", isAuth, deletePost);

router.post("/post/:id/like", isAuth, toggleLike);

router.post("/post/:id/comments", isAuth, addComment);

router.get("/post/:id/comments", isAuth,getComments);

router.delete(
  "/post/:id/comments/:commentId",
  isAuth,
  deleteComment
);

router.post("/poll/vote", isAuth, votePoll);

router.patch("/update/:updateId/pin", isAuth, togglePin);

router.patch("/update/:updateId/view", increaseView);

router.post("/update/:updateId/like", isAuth, toggleLike);

router.patch("/update/visibility", isAuth, updateVisibility)

export default router;