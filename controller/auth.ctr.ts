
import bcrypt from "bcrypt";
import type { NextFunction, Request, Response } from "express";
import Auth from "../models/auth-madel.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import sendEmail from "../utils/emil-sender.js";
import tokinGenereter from "../utils/tokin-genereter.js";

// 1. REGISTER
export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { username, email, password } = req.body;

        const candidate = await Auth.findOne({ where: { email } });
        if (candidate) throw CustomErrorHandler.BadRequest("Bu email band");

        const hashedPassword = await bcrypt.hash(password, 12);
        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

        const user = await Auth.create({
            username,
            email,
            password: hashedPassword,
            verifyCode,
            isVerified: false
        });

        await sendEmail({
            to: email,
            subject: "Tasdiqlash kodi",
            html: `<h1>Kodingiz: ${verifyCode}</h1>`
        });

        res.status(201).json({ message: "Kod yuborildi", userId: user.id });
    } catch (e) { next(e); }
};

// 2. VERIFY
export const verify = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, code } = req.body;

        if (!code) {
            throw CustomErrorHandler.BadRequest("Tasdiqlash kodi kiritilmadi!");
        }

        const user = await Auth.scope('withPassword').findOne({ where: { email } });

        if (!user || String(user.verifyCode) !== String(code).trim()) {
            throw CustomErrorHandler.BadRequest("Kod xato yoki foydalanuvchi allaqachon tasdiqlangan");
        }

        user.isVerified = true;
        user.verifyCode = null; 
        await user.save();

        const tokens = tokinGenereter.generateTokens({ id: user.id, role: user.role });

        res.cookie('refreshToken', tokens.refreshToken, { 
            maxAge: 30 * 24 * 60 * 60 * 1000, 
            httpOnly: true,
            secure: false
        });

        res.json({ ...tokens, user });
    } catch (e) { next(e); }
};





// 3. LOGIN
export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
      
const user = await Auth.scope('withPassword').findOne({ where: { email } });


        if (!user) throw CustomErrorHandler.NotFound("Topilmadi");
        if (!user.isVerified) throw CustomErrorHandler.BadRequest("verify kodini tasdiqlang");

        const isPassEquals = await bcrypt.compare(password, user.password);
        if (!isPassEquals) throw CustomErrorHandler.BadRequest("Parol xato");

        const tokens = tokinGenereter.generateTokens({ id: user.id, role: user.role });
            
          
        res.cookie('refreshToken', tokens.refreshToken, { 
            maxAge: 30 * 24 * 60 * 60 * 1000, 
            httpOnly: true,
            secure: false, 
                sameSite: 'lax',  
        });
             
        res.cookie('accssesTokin',tokens.accessToken, {
            maxAge: 3600 * 1000 * 24 * 15 ,
            httpOnly: true,
            secure: false,
        })

        res.json({ ...tokens, user });
    } catch (error) { 
        next(error); 
    }
};
 

// 4. REFRESH TOKEN
export const refresh = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { refreshToken } = req.cookies; // Cookie-dan olish
        
        if (!refreshToken) {
            throw CustomErrorHandler.UnAuthorized("Refresh token topilmadi");
        }

        // 1. Tokenni tekshirish
        const userData = tokinGenereter.validateRefreshToken(refreshToken);
        if (!userData) {
            throw CustomErrorHandler.UnAuthorized("Token yaroqsiz yoki muddati o'tgan");
        }

        // 2. Bazadan foydalanuvchini topish
        const user = await Auth.findByPk(userData.id);
        if (!user) {
            throw CustomErrorHandler.NotFound("Foydalanuvchi topilmadi");
        }

        // 3. Yangi tokenlar juftligini yaratish
        const tokens = tokinGenereter.generateTokens({ id: user.id, role: user.role });

        // 4. Yangi refresh tokenni yana cookie-ga yozish (yangilash)
        res.cookie('refreshToken', tokens.refreshToken, { 
            maxAge: 30 * 24 * 60 * 60 * 1000, 
            httpOnly: true,
            secure: false 
        });

        // Faqat yangi access tokenni qaytaramiz (refresh token cookie-da qoladi)
        res.json({ accessToken: tokens.accessToken, user });
    } catch (e) {
        next(e);
    }
};


export default {
    register,
    verify, 
    login,
    refresh
}