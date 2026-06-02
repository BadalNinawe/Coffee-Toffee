import express from "express";
import { getUserById, login, logout, signup, updateUserProfile ,getAllUsers, getCreatorAnalytics} from "../controllers/userController.js";
import isAuth from "../middleware/isAuth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/signup", signup);

router.post("/login", login);
router.post("/logout",isAuth, logout);
router.put(
  "/update/:id",
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "coverImage", maxCount: 1 },
  ]),
  updateUserProfile
);

router.get('/getAllUsers',isAuth,getAllUsers)
router.get('/getUserById/:id',isAuth,getUserById);

router.get(
  "/analytics",
  isAuth,
  getCreatorAnalytics
);
export default router;