import type { NextFunction, Request, Response } from "express";
export declare const addToCart: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getMyCart: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const removeFromCart: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=cart.ctr.d.ts.map