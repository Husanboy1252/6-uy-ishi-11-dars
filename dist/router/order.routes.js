import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middelwear.js";
import { createOrder, getMyOrders, getOneOrder } from "../controller/order.ctr.js";
const orderRouter = Router();
orderRouter.post("/create_order", authMiddleware, createOrder);
orderRouter.get("/get_my_order", authMiddleware, getMyOrders);
orderRouter.get("/get:id", authMiddleware, getOneOrder);
export default orderRouter;
//# sourceMappingURL=order.routes.js.map