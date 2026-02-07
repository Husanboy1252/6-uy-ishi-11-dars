import jwt from "jsonwebtoken";
import CustomErrorHandler from "../utils/custom-error-handler.js";
export const authMiddleware = (req, res, next) => {
    try {
        const accessToken = req.cookies.accssesTokin;
        const userData = jwt.verify(accessToken, process.env.JWT_ACCESS_SECRET);
        req.user = userData;
        next();
    }
    catch (e) {
        next(CustomErrorHandler.UnAuthorized("Yaroqsiz yoki muddati o'tgan token"));
    }
};
//# sourceMappingURL=auth.middelwear.js.map