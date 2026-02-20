import {LgetAllOrder} from "../logic/order.logic.js";
import {LgetOrderById} from "../logic/order.logic.js";
import {LgetOrderByClientId} from "../logic/order.logic.js";
import {LcreateOrder} from "../logic/order.logic.js";
import {LupdateOrder} from "../logic/order.logic.js";
import {LdeleteOrder} from "../logic/order.logic.js";


export const getAllOrder = LgetAllOrder;
export const getOrderById = LgetOrderById;
export const getOrderByClientId = LgetOrderByClientId;
export const createOrder = LcreateOrder;
export const updateOrder = LupdateOrder;
export const deleteOrder = LdeleteOrder;