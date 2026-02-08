import type { NextFunction, Request, Response } from "express";
import Cart from "../models/cart_madel.js";
import CartItem from "../models/cart_item_madel.js";
import Product from "../models/praduct.madel.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";


export const addToCart = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { productId, quantity } = req.body;
        const userId = (req as any).user?.id; 

        if (!userId) throw CustomErrorHandler.UnAuthorized("Tizimga kirmagansiz");

        // Mahsulot mavjudligini tekshirish
        const product = await Product.findByPk(Number(productId));
        if (!product) {
            throw CustomErrorHandler.NotFound("Bunday mahsulot topilmadi");
        }

        // Omborda yetarli ekanini tekshirish (Lekin sonini o'zgartirmaymiz)
        if (product.count < Number(quantity)) {
            throw CustomErrorHandler.BadRequest(`Omborda mahsulot yetarli emas. Mavjud: ${product.count}`);
        }

        // Foydalanuvchi savatini topish yoki yangi yaratish
        const [cart] = await Cart.findOrCreate({
            where: { userId }
        });

        // Savatda bu mahsulot allaqachon bormi?
        const existingItem = await CartItem.findOne({
            where: { cartId: cart.id, productId: product.id }
        });

        if (existingItem) {
            // Bor bo'lsa miqdorini oshiramiz
            existingItem.quantity += Number(quantity);
            await existingItem.save();
        } else {
            // Yo'q bo'lsa yangi qo'shamiz
            await CartItem.create({
                cartId: cart.id,
                productId: product.id,
                quantity: Number(quantity)
            });
        }

        res.status(200).json({ 
            success: true, 
            message: "Mahsulot savatga qo'shildi" 
        });

    } catch (e) {
        next(e);
    }
};

//  Savatni ko'rish (Get Cart)
export const getMyCart = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user?.id;

        const cart = await Cart.findOne({
            where: { userId },
            include: [
                {
                    model: CartItem,
                    as: "items",
                    include: [{ model: Product, as: "product" }] // Mahsulot ma'lumotlari bilan birga
                }
            ]
        });

        if (!cart) {
            return res.status(200).json({ 
                success: true, 
                data: { items: [], totalAmount: 0 } 
            });
        }

        res.status(200).json({ 
            success: true, 
            data: cart 
        });

    } catch (error) {
        next(error);
    }
};

// 3. Savatdan mahsulotni o'chirish (Remove Item)
export const removeFromCart = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params; // CartItem ID'si

        const item = await CartItem.findByPk(Number(id));
        if (!item) {
            throw CustomErrorHandler.NotFound("Savatda bunday element topilmadi");
        }

        await item.destroy();

        res.status(200).json({ 
            success: true, 
            message: "Mahsulot savatdan olib tashlandi" 
        });

    } catch (error) {
        next(error);
    }
};
