import { Router } from "express";
import {getAllProduct} from "../routes/product.routes.js";
import {getProductById} from "../routes/product.routes.js";
import {getProductByClientId} from "../routes/product.routes.js";
import {createProduct} from "../routes/product.routes.js";
import {updateProduct} from "../routes/product.routes.js";
import {deleteProduct} from "../routes/product.routes.js";

const router = Router();

router.get("/product", getAllProduct);

router.get("/product/:id", getProductById);

router.get("/product/client/:clientid", getProductByClientId);

router.post("/product", createProduct);

router.put("/product", updateProduct);

router.delete("/product/:id", deleteProduct);

export default router;