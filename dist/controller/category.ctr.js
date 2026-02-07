import CustomErrorHandler from "../utils/custom-error-handler.js";
import Category from "../models/category_madel.js";
export const createCategory = async (req, res, next) => {
    try {
        const { title } = req.body;
        if (!title)
            throw CustomErrorHandler.BadRequest("Kategoriya nomi majburiy");
        const image_url = req.file ? `/uploads/${req.file.filename}` : null;
        const category = await Category.create({ title, image_url });
        res.status(201).json({ success: true, data: category });
    }
    catch (e) {
        next(e);
    }
};
export const getAllCategory = async (req, res, next) => {
    try {
        const categories = await Category.findAll({ order: [['name', 'ASC']] });
        res.json({ success: true, count: categories.length, data: categories });
    }
    catch (e) {
        next(e);
    }
};
export const updateCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        const category = await Category.findByPk(Number(id));
        if (!category)
            throw CustomErrorHandler.NotFound("Kategoriya topilmadi");
        const updateData = { name };
        if (req.file) {
            updateData.image_url = `/uploads/${req.file.filename}`;
        }
        await category.update(updateData);
        res.json({ success: true, message: "Yangilandi", data: category });
    }
    catch (e) {
        next(e);
    }
};
export const deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const newId = Number(id);
        const category = await Category.findByPk(newId);
        if (!category) {
            throw CustomErrorHandler.NotFound("Kategoriya topilmadi");
        }
        await category.destroy();
        res.json({
            success: true,
            message: "Kategoriya muvaffaqiyatli o'chirildi"
        });
    }
    catch (e) {
        next(e);
    }
};
export default {
    createCategory,
    getAllCategory,
    updateCategory,
    deleteCategory
};
//# sourceMappingURL=category.ctr.js.map