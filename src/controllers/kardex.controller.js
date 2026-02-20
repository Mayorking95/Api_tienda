import { Router } from "express";
import {getAllKardex} from "../routes/kardex.routes.js";
import {getKardexById} from "../routes/kardex.routes.js";
import {getKardexByProductId} from "../routes/kardex.routes.js";
import {createKardex} from "../routes/kardex.routes.js";
import {updateKardex} from "../routes/kardex.routes.js";
import {deleteKardex} from "../routes/kardex.routes.js";

const router = Router();

router.get("/kardex", getAllKardex);

router.get("/kardex/:id", getKardexById);

router.get("/kardex/product/:productid", getKardexByProductId);

router.post("/kardex", createKardex);

router.put("/kardex", updateKardex);

router.delete("/kardex/:id", deleteKardex);

export default router;