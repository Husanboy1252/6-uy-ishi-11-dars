import CustomErrorHandler from "../utils/custom-error-handler.js";
export const upload_img = async (req, res, next) => {
    try {
        if (!req.file) {
            throw CustomErrorHandler.BadRequest("Rasm yuklanmadi!");
        }
        const PORT = process.env.PORT || 3008;
        const filePath = `http://localhost:${PORT}/uploads/${req.file.filename}`;
        return res.status(201).json({
            success: true,
            filePath: filePath
        });
    }
    catch (e) {
        next(e);
    }
};
export const upload_multi = async (req, res, next) => {
    try {
        const files = req.files;
        if (!files || files.length === 0) {
            throw CustomErrorHandler.BadRequest("Rasmlar tanlanmagan!");
        }
        const PORT = process.env.PORT || 3008;
        const filePaths = files.map((img) => `http://localhost:${PORT}/uploads/${img.filename}`);
        return res.status(201).json({
            success: true,
            filePaths: filePaths
        });
    }
    catch (e) {
        next(e);
    }
};
export default { upload_img, upload_multi };
//# sourceMappingURL=upload.ctr.js.map