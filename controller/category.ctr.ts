import type { NextFunction, Request, Response } from "express";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import Category from "../models/category_madel.js";
import type { CustomRequest } from "../middleware/auth.middelwear.js";


export const createCategory = async (req: CustomRequest, res: Response, next: NextFunction) => {
    try {
        const { title } = req.body;
        if (!title) throw CustomErrorHandler.BadRequest("Kategoriya nomi majburiy");

        const img_url = req.file ? `/uploads/${req.file.filename}` : null;

        const category = await Category.create({
             title, 
             img_url });
        res.status(201).json({ success: true, data: category });
    } catch (error) { next(error); }
};

export const getAllCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const categories = await Category.findAll({ order: [['title', 'ASC']] });
        res.json({ success: true, count: categories.length, data: categories });
    } catch (error) { next(error); }
};

export const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { title } = req.body;
        const category = await Category.findByPk(Number(id));

        if (!category) throw CustomErrorHandler.NotFound("Kategoriya topilmadi");

        const updateData: any = { title };
        if (req.file) {
            updateData.image_url = `/uploads/${req.file.filename}`;
        }

        await category.update(updateData);
        res.json({ success: true, message: "Yangilandi", data: category });
    } catch (error) { next(error); }
};


export const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const newId = Number(id); // 'as string' shart emas, req.params.id o'zi string
        
        const category = await Category.findByPk(newId);

        if (!category) {
            throw CustomErrorHandler.NotFound("Kategoriya topilmadi");
        }

        // TO'G'RI: Obyektni o'zini o'chiramiz, qavs ichi bo'sh bo'ladi
        await category.destroy();

        res.json({ 
            success: true, 
            message: "Kategoriya muvaffaqiyatli o'chirildi" 
        });
    } catch (error) { 
        next(error); 
    }
};


export default {
    createCategory,
    getAllCategory,
    updateCategory,
    deleteCategory
}