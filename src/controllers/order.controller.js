import { Router } from "express";
import {getAllOrder} from "../routes/order.routes.js";
import {getOrderById} from "../routes/order.routes.js";
import {getOrderByClientId} from "../routes/order.routes.js";
import {createOrder} from "../routes/order.routes.js";
import {updateOrder} from "../routes/order.routes.js";
import {deleteOrder} from "../routes/order.routes.js";

const router = Router();

router.get("/order", getAllOrder);

router.get("/order/:id", getOrderById);

router.get("/order/client/:clientid", getOrderByClientId);

router.post("/order", createOrder);

router.put("/order", updateOrder);

router.delete("/order/:id", deleteOrder);

export default router;