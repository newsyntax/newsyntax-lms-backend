const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

module.exports = (destination, fileSizeLimit) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      const fileUploadPath = path.resolve(destination);
      cb(null, fileUploadPath);
    },
    filename: (req, file, cb) => {
      const uniqueFileName = crypto
        .createHash("SHA256")
        .update(file.originalname)
        .digest("hex");

      const extention = path.extname(file.originalname);

      cb(null, uniqueFileName + extention);
    },
  });

  return multer({ storage, limits: { fileSize: fileSizeLimit } });
};
