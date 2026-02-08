import { Router } from "express";
import { addProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/praduct.ctr.js";
import { upload } from "../utils/multer.js"; // Multer obyektini to'g'ri import qiling

const praductRouter = Router();


praductRouter.get('/get_all_praducts', getAllProducts);
praductRouter.get('/get_one_praduct/:id', getOneProduct); 
praductRouter.post('/add_praduct',  upload.fields([ { name: 'image', maxCount: 1 }, { name: 'gallery', maxCount: 5 } ]), addProduct);
praductRouter.put('/update_praduct/:id',  upload.fields([ { name: 'image', maxCount: 1 },  { name: 'gallery', maxCount: 5 }]),  updateProduct);
praductRouter.delete('/delete_praduct/:id', deleteProduct);

export default praductRouter;
