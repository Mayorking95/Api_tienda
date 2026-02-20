import { Router } from "express";
import {getAllShoppingChart} from "../routes/shoppingchart.routes.js";
import {getShoppingChartById} from "../routes/shoppingchart.routes.js";
import {getShoppingChartByStatusId} from "../routes/shoppingchart.routes.js";
import {createShoppingChart} from "../routes/shoppingchart.routes.js";
import {updateShoppingChart} from "../routes/shoppingchart.routes.js";
import {deleteShoppingChart} from "../routes/shoppingchart.routes.js";

const router = Router();

router.get("/shoppingchart", getAllShoppingChart);

router.get("/shoppingchart/:id", getShoppingChartById);

router.get("/shoppingchart/status/:statusid", getShoppingChartByStatusId);

router.post("/shoppingchart", createShoppingChart);

router.put("/shoppingchart", updateShoppingChart);

router.delete("/shoppingchart/:id", deleteShoppingChart);

export default router;