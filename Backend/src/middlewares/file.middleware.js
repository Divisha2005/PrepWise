const multer = require("multer")


const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype !== "application/pdf") {
            return cb(new multer.MulterError("LIMIT_UNEXPECTED_FILE", "resume"))
        }

        cb(null, true)
    },
})


module.exports = upload
