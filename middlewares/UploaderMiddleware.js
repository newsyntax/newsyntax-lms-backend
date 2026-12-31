const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

module.exports = (fileDestination, fileSizeLimit) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      //resolving the file destination to upload from arguman
      const uploadPath = path.resolve(fileDestination);
      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      //hashing file name
      const fileUniqueName = crypto
        .createHash("SHA256")
        .update(file.originalname)
        .digest("hex");

      //get the file extention
      const fileExtention = path.extname(file.originalname);

      //creating the file
      cb(null, fileUniqueName + fileExtention);
    },
  });

  return multer({ storage, limits: { fileSize: fileSizeLimit } });
};
