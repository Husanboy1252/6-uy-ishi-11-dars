import { Router } from "express";
import { createCategory,  updateCategory, deleteCategory, getAllCategory } from "../controller/category.ctr.js";
import { authMiddleware } from "../middleware/auth.middelwear.js";
// import {isAdmin}  from "../middleware/admin.middlewear.js";
import { upload } from "../utils/multer.js";
import { isAdmin } from "../middleware/admin.middlewear.js";

const CategoryRouter = Router();

// Hamma uchun ochiq
CategoryRouter.get("/get_all_category",getAllCategory);

// Faqat Adminlar uchun himoyalangan yo'llar
CategoryRouter.post("/add", authMiddleware, isAdmin, upload.single("image"), createCategory);
CategoryRouter.put("/update/:id", authMiddleware, isAdmin, upload.single("image"), updateCategory);
CategoryRouter.delete("/delete/:id", authMiddleware, isAdmin, deleteCategory);

export default CategoryRouter;
