import { Router } from "express";
import {getAllShoppingChartDetail} from "../routes/shoppingchartdetail.routes.js";
import {getShoppingChartDetailById} from "../routes/shoppingchartdetail.routes.js";
import {getShoppingChartDetailByShoppingChartId} from "../routes/shoppingchartdetail.routes.js";
import {createShoppingChartDetail} from "../routes/shoppingchartdetail.routes.js";
import {updateShoppingChartDetail} from "../routes/shoppingchartdetail.routes.js";
import {deleteShoppingChartDetail} from "../routes/shoppingchartdetail.routes.js";

const router = Router();

router.get("/shoppingchartdetail", getAllShoppingChartDetail);

router.get("/shoppingchartdetail/:id", getShoppingChartDetailById);

router.get("/shoppingchartdetail/shoppingchart/:shoppingchartid", getShoppingChartDetailByShoppingChartId);

router.post("/shoppingchartdetail", createShoppingChartDetail);

router.put("/shoppingchartdetail", updateShoppingChartDetail);

router.delete("/shoppingchartdetail/:id", deleteShoppingChartDetail);

export default router;