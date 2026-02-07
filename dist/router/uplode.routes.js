import { Router } from "express";
import { upload_img, upload_multi } from "../controller/upload.ctr.js";
import { upload } from "../utils/multer.js";
const uplodeRouter = Router();
uplodeRouter.post("/upload_url", upload.single("file"), upload_img);
uplodeRouter.post("/upload_url", upload.array("file"), upload_multi);
export default uplodeRouter;
//# sourceMappingURL=uplode.routes.js.map