import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middelwear.js";
import { addToCart, getMyCart, removeFromCart } from "../controller/cart.ctr.js";
// import { addToCart, getMyCart, removeFromCart } from "../controllers/cart_controller.js";
// import authMiddleware from "../middlewares/auth-middleware.js"; // Sizdagi auth middleware nomi

const cartRouter = Router();


cartRouter.post("/add_card", authMiddleware, addToCart);
cartRouter.get("/get_my_card", authMiddleware, getMyCart);
cartRouter.delete("/delete/:id", authMiddleware, removeFromCart);

export default cartRouter;
