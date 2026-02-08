import type { NextFunction, Request, Response } from "express";
import type { CustomRequest } from "../middleware/auth.middelwear.js";
export declare const addProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getAllProducts: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getOneProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateProduct: (req: CustomRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=praduct.ctr.d.ts.map