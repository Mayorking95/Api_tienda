import { Router } from "express";
import {getAllImages} from "../routes/images.routes.js";
import {getImageById} from "../routes/images.routes.js";
import {getImageByProductId} from "../routes/images.routes.js";
import {createImage} from "../routes/images.routes.js";
import {updateImage} from "../routes/images.routes.js";
import {deleteImage} from "../routes/images.routes.js";

const router = Router();

router.get("/images", getAllImages);

router.get("/images/:id", getImageById);

router.get("/images/product/:productid", getImageByProductId);

router.post("/images", createImage);

router.put("/images", updateImage);

router.delete("/images/:id", deleteImage);

export default router;