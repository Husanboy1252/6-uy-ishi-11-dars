import type { NextFunction, Request, Response } from 'express';
import CustomErrorHandler from '../utils/custom-error-handler.js';


export const errorMiddleware = (err: any, req: any, res: any, next: any) => {
    if (err instanceof CustomErrorHandler) {
        return res.status(err.status).json({ message: err.message, errors: err.errors });
    }

    // --- AGAR SEQUELIZE VALIDATSIYADAN O'TMASA ---
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({ 
            message: "Ma'lumotlar xato kiritildi", 
            errors: err.errors.map((e: any) => e.message) 
        });
    }

    console.error(err);
    return res.status(500).json({ message: "Serverda kutilmagan xatolik" });
};
