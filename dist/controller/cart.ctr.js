import Cart from "../models/cart_madel.js";
import CartItem from "../models/cart_item_madel.js";
import Product from "../models/praduct.madel.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
export const addToCart = async (req, res, next) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.user?.id;
        if (!userId)
            throw CustomErrorHandler.UnAuthorized("Tizimga kirmagansiz");
        const product = await Product.findByPk(Number(productId));
        if (!product) {
            throw CustomErrorHandler.NotFound("Bunday mahsulot topilmadi");
        }
        if (product.count < Number(quantity)) {
            throw CustomErrorHandler.BadRequest(`Omborda mahsulot yetarli emas. Mavjud: ${product.count}`);
        }
        const [cart] = await Cart.findOrCreate({
            where: { userId }
        });
        const existingItem = await CartItem.findOne({
            where: { cartId: cart.id, productId: product.id }
        });
        if (existingItem) {
            existingItem.quantity += Number(quantity);
            await existingItem.save();
        }
        else {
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
    }
    catch (e) {
        next(e);
    }
};
export const getMyCart = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        const cart = await Cart.findOne({
            where: { userId },
            include: [
                {
                    model: CartItem,
                    as: "items",
                    include: [{ model: Product, as: "product" }]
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
    }
    catch (error) {
        next(error);
    }
};
export const removeFromCart = async (req, res, next) => {
    try {
        const { id } = req.params;
        const item = await CartItem.findByPk(Number(id));
        if (!item) {
            throw CustomErrorHandler.NotFound("Savatda bunday element topilmadi");
        }
        await item.destroy();
        res.status(200).json({
            success: true,
            message: "Mahsulot savatdan olib tashlandi"
        });
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=cart.ctr.js.map