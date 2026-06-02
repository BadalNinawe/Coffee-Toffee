// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";

// import userRouter from './routes/userRouter.js'
// import postRouter from './routes/postRouter.js'
// import supportRouter from './routes/supportRouter.js'
// dotenv.config();


// const app = express();
// app.use("/uploads", express.static("uploads"));
// app.use(express.json());
// console.log("MONGO_URI =", process.env.MONGO_URI);
// app.use(cookieParser());

// app.use(
//   cors({
//     origin: "http://localhost:5173", // your frontend
//     credentials: true,
//   })
// );

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log(err));

// const PORT = process.env.PORT || 5000;
// app.use("/api/auth", userRouter);
// app.use("/api/updates", postRouter);
// app.use("/api/updates", supportRouter);

// app.listen(PORT, () => {
//   console.log(`Server Running on ${PORT}`);
// });



import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import userRouter from "./routes/userRouter.js";
import postRouter from "./routes/postRouter.js";
import supportRouter from "./routes/supportRouter.js";
import connectionRouter from './routes/connectionRouter.js';
dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/auth", userRouter);
app.use("/api/updates", postRouter);
app.use("/api/support", supportRouter);
app.use("/api/chat", connectionRouter);
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log("Connecting MongoDB...");
    console.log("URI:", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server Running on Port ${PORT}`);
    });
  } catch (error) {
    console.log("❌ MongoDB Connection Error");
    console.log(error.message);
  }
};

startServer();