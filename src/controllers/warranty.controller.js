import { Router } from "express";
import {getAllWarranty} from "../routes/warranty.routes.js";
import {getWarrantyById} from "../routes/warranty.routes.js";
import {getWarrantyByProductId} from "../routes/warranty.routes.js";
import {createWarranty} from "../routes/warranty.routes.js";
import {updateWarranty} from "../routes/warranty.routes.js";
import {deleteWarranty} from "../routes/warranty.routes.js";

const router = Router();

router.get("/warranty", getAllWarranty);

router.get("/warranty/:id", getWarrantyById);

router.get("/warranty/product/:productid", getWarrantyByProductId);

router.post("/warranty", createWarranty);

router.put("/warranty", updateWarranty);

router.delete("/warranty/:id", deleteWarranty);

export default router;