import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

// Fayl yo'llarini tekshiring (.js kengaytmasi muhim)
import { errorMiddleware } from "./middleware/error-middlewear.js";
import AuthRouter from "./router/auth.routes.js";
import uplodeRouter from "./router/uplode.routes.js";
import userRouter from "./router/user.routes.js";
import praductRouter from "./router/praduct.routes.js";
import CategoryRouter from "./router/category.routes.js";
import cartRouter from "./router/cart.routes.js";
import setupAssociations from "./models/assoctions_madel.js";
import orderRouter from "./router/order.routes.js";


const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
app.use(cookieParser());
const PORT = process.env.PORT || 3008;

setupAssociations()

// Routers
app.use(AuthRouter)
app.use(uplodeRouter)
app.use(userRouter)
app.use(praductRouter)
app.use(CategoryRouter)
app.use(orderRouter)

app.use(cartRouter)


app.use(errorMiddleware);





app.listen(PORT, () => {
    console.log(`server ishladi : ${PORT}`);
});