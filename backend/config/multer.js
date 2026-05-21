const multer = require("multer");

const {
  CloudinaryStorage
} = require("multer-storage-cloudinary");

const cloudinary = require("./cloudinary");

/* =========================
   Cloudinary Storage
========================= */

const storage =
new CloudinaryStorage({

  cloudinary,

  params: {

    folder:
    "plant-disease-images",

    allowed_formats: [
      "jpg",
      "jpeg",
      "png"
    ]
  }
});

/* =========================
   Multer Upload
========================= */

const upload = multer({
  storage
});

module.exports = upload;