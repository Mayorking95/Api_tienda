import { Router } from "express";
import {getAllOrderDetail} from "../routes/orderdetail.routes.js";
import {getOrderDetailById} from "../routes/orderdetail.routes.js";
import {getOrderDetailByOrderId} from "../routes/orderdetail.routes.js";
import {createOrderDetail} from "../routes/orderdetail.routes.js";
import {updateOrderDetail} from "../routes/orderdetail.routes.js";
import {deleteOrderDetail} from "../routes/orderdetail.routes.js";

const router = Router();

router.get("/orderdetail", getAllOrderDetail);

router.get("/orderdetail/:id", getOrderDetailById);

router.get("/orderdetail/order/:orderid", getOrderDetailByOrderId);

router.post("/orderdetail", createOrderDetail);

router.put("/orderdetail", updateOrderDetail);

router.delete("/orderdetail/:id", deleteOrderDetail);

export default router;