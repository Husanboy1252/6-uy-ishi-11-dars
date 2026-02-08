
import type { NextFunction, Request, Response } from "express";
import CustomErrorHandler from "../utils/custom-error-handler.js";

// 1. Single Upload (Bitta rasm)
export const upload_img = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.file) {
            throw CustomErrorHandler.BadRequest("Rasm yuklanmadi!");
        }

        const PORT = process.env.PORT || 3008;
        const filePath = `http://localhost:${PORT}/uploads/${req.file.filename}`;

        return res.status(201).json({
            success: true,
            filePath: filePath
        });
    } catch (error) {
        next(error);
    }
};

// 2. Multiple Upload (Bir nechta rasm)
export const upload_multi = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // req.files massiv ekanligini TS ga bildiramiz
        const files = req.files as Express.Multer.File[];

        if (!files || files.length === 0) {
            throw CustomErrorHandler.BadRequest("Rasmlar tanlanmagan!");
        }

        const PORT = process.env.PORT || 3008;
        const filePaths = files.map(
            (img) => `http://localhost:${PORT}/uploads/${img.filename}`
        );

        return res.status(201).json({
            success: true,
            filePaths: filePaths
        });
    } catch (error) {
        next(error);
    }
};

export default {upload_img, upload_multi}