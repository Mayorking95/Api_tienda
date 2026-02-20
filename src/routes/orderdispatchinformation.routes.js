import {LgetAllOrderDispatchInformation} from "../logic/orderdispatchinformation.logic.js";
import {LgetOrderDispatchInformationById} from "../logic/orderdispatchinformation.logic.js";
import {LgetOrderDispatchInformationByOrderId} from "../logic/orderdispatchinformation.logic.js";
import {LcreateOrderDispatchInformation} from "../logic/orderdispatchinformation.logic.js";
import {LupdateOrderDispatchInformation} from "../logic/orderdispatchinformation.logic.js";
import {LdeleteOrderDispatchInformation} from "../logic/orderdispatchinformation.logic.js";


export const getAllOrderDispatchInformation = LgetAllOrderDispatchInformation;
export const getOrderDispatchInformationById = LgetOrderDispatchInformationById;
export const getOrderDispatchInformationByOrderId = LgetOrderDispatchInformationByOrderId;
export const createOrderDispatchInformation = LcreateOrderDispatchInformation;
export const updateOrderDispatchInformation = LupdateOrderDispatchInformation;
export const deleteOrderDispatchInformation = LdeleteOrderDispatchInformation;