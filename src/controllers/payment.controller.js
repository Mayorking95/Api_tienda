import { Router } from "express";
import {getAllPayment} from "../routes/payment.routes.js";
import {getPaymentById} from "../routes/payment.routes.js";
import {getPaymentByOrderId} from "../routes/payment.routes.js";
import {createPayment} from "../routes/payment.routes.js";
import {updatePayment} from "../routes/payment.routes.js";
import {deletePayment} from "../routes/payment.routes.js";

const router = Router();

router.get("/payment", getAllPayment);

router.get("/payment/:id", getPaymentById);

router.get("/payment/order/:orderid", getPaymentByOrderId);

router.post("/payment", createPayment);

router.put("/payment", updatePayment);

router.delete("/payment/:id", deletePayment);

export default router;