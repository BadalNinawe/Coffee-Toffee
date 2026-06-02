// import multer from "multer";
// import path from "path";

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     const uniqueName = Date.now() + "-" + file.originalname;
//     cb(null, uniqueName);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpeg|jpg|png|webp/;
//   const ext = path.extname(file.originalname).toLowerCase();
//   const mime = allowedTypes.test(file.mimetype);

//   if (mime && allowedTypes.test(ext)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only images are allowed"));
//   }
// };

// export const upload = multer({
//   storage,
//   fileFilter,
// });



import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

// ✅ FIXED FILE FILTER
const fileFilter = (req, file, cb) => {
  const imageTypes = /jpeg|jpg|png|webp/;
  const videoTypes = /mp4|mov|avi|mkv/;

  const ext = path.extname(file.originalname).toLowerCase();
  const extValid =
    imageTypes.test(ext) || videoTypes.test(ext);

  const mimeValid =
    file.mimetype.startsWith("image/") ||
    file.mimetype.startsWith("video/");

  if (extValid && mimeValid) {
    cb(null, true);
  } else {
    cb(new Error("Only image and video files are allowed"));
  }
};

export const upload = multer({
  storage,
  fileFilter,
});