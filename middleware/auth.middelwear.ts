import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import CustomErrorHandler from "../utils/custom-error-handler.js";

export interface CustomRequest extends Request {
    user?: any;
    image?: string | undefined
}

export const authMiddleware = (req: CustomRequest, res: Response, next: NextFunction) => {
  try {
   
    
    // const authHeader = req.headers.authorization;
    const accessToken = req.cookies.accssesTokin;
    // const accessToken = authHeader && authHeader.split(' ')[1];

    // if (!accessToken) {
    //   throw CustomErrorHandler.UnAuthorized(
    //     "Kirish taqiqlangan (Token topilmadi)",
    //   );
    // }

    const userData = jwt.verify(
      accessToken,
      process.env.JWT_ACCESS_SECRET as string,
    );

    req.user = userData;

    next();
  } catch (e) {
    next(CustomErrorHandler.UnAuthorized("Yaroqsiz yoki muddati o'tgan token"));
  }
};
