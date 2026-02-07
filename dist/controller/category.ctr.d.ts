import type { NextFunction, Request, Response } from "express";
import type { CustomRequest } from "../middleware/auth.middelwear.js";
export declare const createCategory: (req: CustomRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getAllCategory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateCategory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteCategory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const _default: {
    createCategory: (req: CustomRequest, res: Response, next: NextFunction) => Promise<void>;
    getAllCategory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    updateCategory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    deleteCategory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
};
export default _default;
//# sourceMappingURL=category.ctr.d.ts.map