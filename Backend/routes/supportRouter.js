import express from "express";
import isAuth from "../middleware/isAuth.js";
import { createPayment, getAllSupporters, getFiveTopSupporters, getMonthlyStats, getMyReceivedTransactions, getMySentTransactions, getMySupporters, getRecentSupporters, getSupportHistory, getSupportStats, getTopSupporters, verifyPayment } from "../controllers/supportController.js";

const router = express.Router();

router.post("/create-payment", isAuth, createPayment);

router.post("/verify-payment", isAuth, verifyPayment);

router.get("/myRecieverTran", isAuth, getMyReceivedTransactions);

router.get('/get-allsupporter',isAuth,getAllSupporters);


router.get("/getMySentTransition", isAuth, getMySentTransactions);


router.get("/top-supporters", isAuth, getTopSupporters);

router.get("/recent-supporters", isAuth, getRecentSupporters);

router.get("/stats", isAuth, getSupportStats);

router.get("/history", isAuth, getSupportHistory);


router.get("/monthly-stats",isAuth, getMonthlyStats);


router.get("/getFiveSupport",isAuth, getFiveTopSupporters);

export default router;