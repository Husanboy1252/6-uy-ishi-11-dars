import CustomErrorHandler from "../utils/custom-error-handler.js";
export const isAdmin = (req, res, next) => {
    const authReq = req;
    try {
        if (authReq.user && (authReq.user.role === 'admin' || authReq.user.role === 'superadmin')) {
            return next();
        }
        throw CustomErrorHandler.Forbidden("Faqat adminlar uchun ruxsat berilgan");
    }
    catch (e) {
        next(e);
    }
};
//# sourceMappingURL=admin.middlewear.js.map