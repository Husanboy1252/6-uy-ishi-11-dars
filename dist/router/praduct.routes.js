import { Router } from "express";
import { addProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/praduct.ctr.js";
const praductRouter = Router();
praductRouter.get('/get_all_praducts', getAllProducts);
praductRouter.get('/get_One_praduct', getOneProduct);
praductRouter.get('/add_praduct', addProduct);
praductRouter.get('/update_praduct', updateProduct);
praductRouter.get('/delete_praduct', deleteProduct);
export default praductRouter;
//# sourceMappingURL=praduct.routes.js.map