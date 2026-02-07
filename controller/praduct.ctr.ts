

import Product from "../models/praduct.madel.js";
import { ProductImage } from "../models/praduct_img.madel.js";
import Category from "../models/category_madel.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import type { NextFunction, Request, Response } from "express";
import { Auth } from "../models/auth-madel.js";

export const addProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const files = req.files as { [fieldname: string]: Express.Multer.File[] };
        const { title, price, description, count, categoryId } = req.body;

      
        const mainImage = files['image'] && files['image'][0] 
            ? `/uploads/${files['image'][0].filename}` 
            : null;

      
        const product = await Product.create({
            title, price, description, count, categoryId,
            image_url: mainImage
        });

    
        if (files['gallery'] && files['gallery'].length > 0) {
            const galleryData = files['gallery'].map(file => ({
                image_url: `/uploads/${file.filename}`,
                productId: product.id
            }));
            await ProductImage.bulkCreate(galleryData);
        }

        res.status(201).json({ success: true, data: product });
    } catch (e) { next(e); }
};


export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await Product.findAll({
            include: [
                { model: Category, as: 'category' },
                { model: ProductImage, as: 'gallery' }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json({ success: true, count: products.length, data: products });
    } catch (e) { next(e); }
};

export const getOneProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

    
        const productId = Number(id);

        if (isNaN(productId)) {
            throw CustomErrorHandler.BadRequest("ID noto'g'ri formatda yuborildi");
        }

        const product = await Product.findByPk(productId, {
            include: [
                { 
                    model: Category, 
                    as: 'category' 
                },
                { 
                    model: ProductImage, 
                    as: 'gallery' 
                }
            ]
        });

        if (!product) {
            throw CustomErrorHandler.NotFound("Mahsulot topilmadi");
        }

        res.status(200).json({ 
            success: true, 
            data: product 
        });

    } catch (e) { 
        next(e); 
    }
};


export const updateProduct = async (req: any, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { title, price, description, count, categoryId } = req.body;

    
        const product = await Product.findByPk(Number(id));
        if (!product) {
            throw CustomErrorHandler.NotFound("Mahsulot topilmadi");
        }

        const user = await Auth.findByPk(req.user.id);
        if (!user) {
            throw CustomErrorHandler.NotFound("Foydalanuvchi topilmadi");
        }

        const category = await Category.findByPk(Number(categoryId));
        if (!category) {
            throw CustomErrorHandler.NotFound("Bunday kategoriya mavjud emas");
        }

        const files = req.files as { [fieldname: string]: Express.Multer.File[] };
        let updateData: any = {
            title,
            price,
            description,
            count,
            categoryId: category.id
        };

       
        await product.update(updateData);

 
        if (files && files['gallery']) {
            await ProductImage.destroy({ where: { productId: product.id } });

            const galleryData = files['gallery'].map(file => ({
                image_url: `/uploads/${file.filename}`,
                productId: product.id
            }));
            await ProductImage.bulkCreate(galleryData);
        }

        res.status(200).json({
            success: true,
            message: "Mahsulot muvaffaqiyatli yangilandi"
        });

    } catch (error) {
        next(error);
    }
};


export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(Number(id));
        if (!product) throw CustomErrorHandler.NotFound("Mahsulot topilmadi");


        await product.destroy();
        res.json({ success: true, message: "Mahsulot o'chirildi" });
    } catch (e) { next(e); }
};
