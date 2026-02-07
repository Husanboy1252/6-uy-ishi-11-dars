import { Router } from "express";
import { login, refresh, register, verify } from "../controller/auth.ctr.js";
const AuthRouter = Router();
AuthRouter.post("/register", register);
AuthRouter.post("/verify", verify);
AuthRouter.post("/login", login);
AuthRouter.get("/refresh", refresh);
export default AuthRouter;
//# sourceMappingURL=auth.routes.js.map