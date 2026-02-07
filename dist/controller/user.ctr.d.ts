import type { NextFunction, Request, Response } from "express";
declare const getAllUsers: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const getOneUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const updateUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const deleteUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export { getAllUsers, getOneUser, deleteUser, updateUser };
//# sourceMappingURL=user.ctr.d.ts.map