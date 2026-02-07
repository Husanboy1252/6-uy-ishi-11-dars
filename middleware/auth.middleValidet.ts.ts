
import type { NextFunction, Request, Response } from "express";
import CustomErrorHandler from "../utils/custom-error-handler.js";

export const validateRegister = (req:Request , res: Response, next: NextFunction) => {
    try {
        const { username, email, password, full_name, phone_number } = req.body;

        if (!username || username.length < 3) {
            throw CustomErrorHandler.BadRequest("Username kamida 3 ta belgidan iborat bo'lishi kerak");
        }

        if (!email || !email.includes("@")) {
            throw CustomErrorHandler.BadRequest("Email formati noto'g'ri");
        }

        if (!password || password.length < 6) {
            throw CustomErrorHandler.BadRequest("Parol kamida 6 ta belgidan iborat bo'lishi kerak");
        }

     

        next();
    } catch (error) {
        next(error);
    }
};

export const validateLogin = (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(CustomErrorHandler.BadRequest("Email va parol majburiy!"));
    }
    next();
};
