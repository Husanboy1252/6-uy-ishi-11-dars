import Auth from "../models/auth-madel.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
const getAllUsers = async (req, res, next) => {
    try {
        const users = await Auth.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.status(200).json({ success: true, count: users.length, data: users });
    }
    catch (e) {
        next(e);
    }
};
const getOneUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await Auth.findByPk(Number(id));
        if (!user)
            throw CustomErrorHandler.NotFound("Foydalanuvchi topilmadi");
        res.status(200).json({ success: true, data: user });
    }
    catch (e) {
        next(e);
    }
};
const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const user = await Auth.findByPk(Number(id));
        if (!user)
            throw CustomErrorHandler.NotFound("Foydalanuvchi topilmadi");
        if (req.file) {
            updateData.image_url = `/uploads/${req.file.filename}`;
        }
        await user.update(updateData);
        res.status(200).json({ success: true, message: "Yangilandi", data: user });
    }
    catch (e) {
        next(e);
    }
};
const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await Auth.findByPk(Number(id));
        if (!user)
            throw CustomErrorHandler.NotFound("Foydalanuvchi topilmadi");
        await user.destroy();
        res.status(200).json({ success: true, message: "Foydalanuvchi o'chirildi" });
    }
    catch (e) {
        next(e);
    }
};
export { getAllUsers, getOneUser, deleteUser, updateUser };
//# sourceMappingURL=user.ctr.js.map