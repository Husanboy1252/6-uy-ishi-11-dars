import Cart from "../models/cart_madel.js";
import CartItem from "../models/cart_item_madel.js";
import Product from "../models/praduct.madel.js";
import Order from "../models/order_madel.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import type { NextFunction, Request, Response } from "express";

//  Yangi buyurtma yaratish 
export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user?.id;
        const { address, workplace, email, paymentMethod } = req.body;

        if (!address || !email || !paymentMethod) {
            throw CustomErrorHandler.BadRequest("Manzil, email va to'lov turi majburiy!");
        }

        const cart = await Cart.findOne({
            where: { userId },
            include: [{ 
                model: CartItem, 
                as: "items", 
                include: [{ model: Product, as: "product" }] 
            }]
        });

        if (!cart || cart.items.length === 0) {
            throw CustomErrorHandler.BadRequest("Savat bo'sh!");
        }

        let totalAmount = 0;
        const orderProducts = cart.items.map((item: any) => {
            totalAmount += item.quantity * item.product.price;
            return {
                productId: item.product.id,
                title: item.product.title,
                quantity: item.quantity,
                price: item.product.price
            };
        });

        const newOrder = await Order.create({
            userId,
            items: orderProducts,
            totalPrice: totalAmount,
            address,
            workplace,
            email,
            paymentMethod,
            status: "PENDING"
        });

        await CartItem.destroy({ where: { cartId: cart.id } });

        res.status(201).json({ 
            success: true, 
            message: "Buyurtma muvaffaqiyatli yaratildi", 
            data: newOrder 
        });
    } catch (e) {
        next(e);
    }
};

//  Foydalanuvchining o'z buyurtmalarini ko'rishi
export const getMyOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user?.id;
        const orders = await Order.findAll({ 
            where: { userId },
            order: [['createdAt', 'DESC']] 
        });
        res.json({ success: true, data: orders });
    } catch (e) { next(e); }
};

//  Bitta buyurtmani ko'rish
export const getOneOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const order = await Order.findByPk(Number(id));
        if (!order) throw CustomErrorHandler.NotFound("Buyurtma topilmadi");
        
        res.json({ success: true, data: order });
    } catch (e) { next(e); }
};
