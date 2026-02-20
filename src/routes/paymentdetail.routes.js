import {LgetAllPaymentDetail} from "../logic/paymentdetail.logic.js";
import {LgetPaymentDetailById} from "../logic/paymentdetail.logic.js";
import {LgetPaymentDetailByPaymentId} from "../logic/paymentdetail.logic.js";
import {LcreatePaymentDetail} from "../logic/paymentdetail.logic.js";
import {LupdatePaymentDetail} from "../logic/paymentdetail.logic.js";
import {LdeletePaymentDetail} from "../logic/paymentdetail.logic.js";


export const getAllPaymentDetail = LgetAllPaymentDetail;
export const getPaymentDetailById = LgetPaymentDetailById;
export const getPaymentDetailByPaymentId = LgetPaymentDetailByPaymentId;
export const createPaymentDetail = LcreatePaymentDetail;
export const updatePaymentDetail = LupdatePaymentDetail;
export const deletePaymentDetail = LdeletePaymentDetail;