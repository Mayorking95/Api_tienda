import {LgetAllOrderDetail} from "../logic/orderdetail.logic.js";
import {LgetOrderDetailById} from "../logic/orderdetail.logic.js";
import {LgetOrderDetailByOrderId} from "../logic/orderdetail.logic.js";
import {LcreateOrderDetail} from "../logic/orderdetail.logic.js";
import {LupdateOrderDetail} from "../logic/orderdetail.logic.js";
import {LdeleteOrderDetail} from "../logic/orderdetail.logic.js";


export const getAllOrderDetail = LgetAllOrderDetail;
export const getOrderDetailById = LgetOrderDetailById;
export const getOrderDetailByOrderId = LgetOrderDetailByOrderId;
export const createOrderDetail = LcreateOrderDetail;
export const updateOrderDetail = LupdateOrderDetail;
export const deleteOrderDetail = LdeleteOrderDetail;