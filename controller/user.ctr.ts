
import type { NextFunction, Request, Response } from "express";
import Auth from "../models/auth-madel.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";

// GETALLUSERS
 const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await Auth.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.status(200).json({ success: true, count: users.length, data: users });
    } catch (e) { next(e); }
};


 const getOneUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const user = await Auth.findByPk(Number(id));

        if (!user) throw CustomErrorHandler.NotFound("Foydalanuvchi topilmadi");

        // Rolga qarab (agar admin bo'lsa mahsulotlari, user bo'lsa yoqqanlari bilan)
        // Bu yerda include: ["products"] kabi bog'liqliklarni qo'shish mumkin
        res.status(200).json({ success: true, data: user });
    } catch (e) { next(e); }
};

// 3. UPDATE USER
 const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const updateData = req.body; // DTO-siz to'g'ridan-to'g'ri body'dan olamiz

        const user = await Auth.findByPk(Number(id));
        if (!user) throw CustomErrorHandler.NotFound("Foydalanuvchi topilmadi");

        // Agar rasm yuklangan bo'lsa
        if (req.file) {
            updateData.image_url = `/uploads/${req.file.filename}`;
        }

        await user.update(updateData);
        res.status(200).json({ success: true, message: "Yangilandi", data: user });
    } catch (e) { next(e); }
};

// 4. DELETE USER
 const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const user = await Auth.findByPk(Number(id));

        if (!user) throw CustomErrorHandler.NotFound("Foydalanuvchi topilmadi");

        await user.destroy();
        res.status(200).json({ success: true, message: "Foydalanuvchi o'chirildi" });
    } catch (e) { next(e); }
};


export  {
    getAllUsers,
    getOneUser,
    deleteUser,
    updateUser
}
