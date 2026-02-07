import CustomErrorHandler from '../utils/custom-error-handler.js';
export const errorMiddleware = (err, req, res, next) => {
    if (err instanceof CustomErrorHandler) {
        return res.status(err.status).json({ message: err.message, errors: err.errors });
    }
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({
            message: "Ma'lumotlar xato kiritildi",
            errors: err.errors.map((e) => e.message)
        });
    }
    console.error(err);
    return res.status(500).json({ message: "Serverda kutilmagan xatolik" });
};
//# sourceMappingURL=error-middlewear.js.map