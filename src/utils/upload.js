import multer from "multer"
import path from "path"
import fs from "fs"
const uploadDir = path.join(process.cwd(), "tmp", "my-uploads")
fs.mkdirSync(uploadDir, { recursive: true })
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})
// allow only PDF and Excel (.xls, .xlsx)
const allowedMimes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
  "application/vnd.ms-excel" // .xls
]
const allowedExt = [".pdf", ".xls", ".xlsx"]

function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase()
  if (allowedMimes.includes(file.mimetype) && allowedExt.includes(ext)) {
    cb(null, true)
  } else {
    cb(new Error("Only PDF and Excel files (.pdf, .xls, .xlsx) are allowed"), false)
  }
}

export const upload = multer({ storage: storage,fileFilter,limits:{fileSize:10*1024*1024} })  