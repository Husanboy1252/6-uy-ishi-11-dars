import { Router } from "express";
import { deleteUser, getAllUsers, getOneUser, updateUser } from "../controller/user.ctr.js";
const userRouter = Router();
userRouter.get("/get_all_user", getAllUsers);
userRouter.get("/get_one_user/:id", getOneUser);
userRouter.delete("/delete_user/:id", deleteUser);
userRouter.put("/update_user/:id", updateUser);
export default userRouter;
//# sourceMappingURL=user.routes.js.map