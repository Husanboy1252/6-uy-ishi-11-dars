import type { NextFunction, Request, Response } from "express";
import CustomErrorHandler from "../utils/custom-error-handler.js";

interface AuthRequest extends Request {
    user?: any; 
}

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  
    const authReq = req as AuthRequest;

    try {
        if (authReq.user && (authReq.user.role === 'admin' || authReq.user.role === 'superadmin')) {
            return next();
        }
        throw CustomErrorHandler.Forbidden("Faqat adminlar uchun ruxsat berilgan");
    } catch (e) {
        next(e);
    }
};
