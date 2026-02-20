import { Router } from "express";
import {getAllOrderDispatchInformation} from "../routes/orderdispatchinformation.routes.js";
import {getOrderDispatchInformationById} from "../routes/orderdispatchinformation.routes.js";
import {getOrderDispatchInformationByOrderId} from "../routes/orderdispatchinformation.routes.js";
import {createOrderDispatchInformation} from "../routes/orderdispatchinformation.routes.js";
import {updateOrderDispatchInformation} from "../routes/orderdispatchinformation.routes.js";
import {deleteOrderDispatchInformation} from "../routes/orderdispatchinformation.routes.js";

const router = Router();

router.get("/orderdispinfo", getAllOrderDispatchInformation);

router.get("/orderdispinfo/:id", getOrderDispatchInformationById);

router.get("/orderdispinfo/order/:orderid", getOrderDispatchInformationByOrderId);

router.post("/orderdispinfo", createOrderDispatchInformation);

router.put("/orderdispinfo", updateOrderDispatchInformation);

router.delete("/orderdispinfo/:id", deleteOrderDispatchInformation);
export default router;