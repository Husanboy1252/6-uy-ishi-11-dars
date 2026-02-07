import multer from "multer";
import path from "path";
import fs from "fs";
import CustomErrorHandler from "./custom-error-handler.js";

// 1. Saqlash joyini va fayl nomini sozlash
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = "uploads/";
        // Agar 'uploads' papkasi bo'lmasa, uni yaratadi
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath);
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        // Fayl nomini: vaqt-tasodifiy_son.kengaytma ko'rinishida qiladi
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    }
});

// 2. Fayl turini tekshirish (Faqat rasm bo'lsa ruxsat beradi)
const fileFilter = (req: any, file: Express.Multer.File, cb: any) => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(CustomErrorHandler.BadRequest("Faqat rasm yuklash mumkin!"), false);
    }
};

// 3. Multer obyekti (Asosiy middleware)
export const upload = multer({ 
    storage, 
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 } // Maksimal 2MB rasm uchun
});
