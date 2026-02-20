import {LgetAllPayment} from "../logic/payment.logic.js";
import {LgetPaymentById} from "../logic/payment.logic.js";
import {LgetPaymentByOrderId} from "../logic/payment.logic.js";
import {LcreatePayment} from "../logic/payment.logic.js";
import {LupdatePayment} from "../logic/payment.logic.js";
import {LdeletePayment} from "../logic/payment.logic.js";


export const getAllPayment = LgetAllPayment;
export const getPaymentById = LgetPaymentById;
export const getPaymentByOrderId = LgetPaymentByOrderId;
export const createPayment = LcreatePayment;
export const updatePayment = LupdatePayment;
export const deletePayment = LdeletePayment;