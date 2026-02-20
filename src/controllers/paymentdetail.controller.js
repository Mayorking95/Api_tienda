import { Router } from "express";
import {getAllPaymentDetail} from "../routes/paymentdetail.routes.js";
import {getPaymentDetailById} from "../routes/paymentdetail.routes.js";
import {getPaymentDetailByPaymentId} from "../routes/paymentdetail.routes.js";
import {createPaymentDetail} from "../routes/paymentdetail.routes.js";
import {updatePaymentDetail} from "../routes/paymentdetail.routes.js";
import {deletePaymentDetail} from "../routes/paymentdetail.routes.js";

const router = Router();

router.get("/paymentdetail", getAllPaymentDetail);

router.get("/paymentdetail/:id", getPaymentDetailById);

router.get("/paymentdetail/payment/:paymentid", getPaymentDetailByPaymentId);

router.post("/paymentdetail", createPaymentDetail);

router.put("/paymentdetail", updatePaymentDetail);

router.delete("/paymentdetail/:id", deletePaymentDetail);

export default router;