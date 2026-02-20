import {LgetAllShoppingChart} from "../logic/shoppingchart.logic.js";
import {LgetShoppingChartById} from "../logic/shoppingchart.logic.js";
import {LgetShoppingChartByStatusId} from "../logic/shoppingchart.logic.js";
import {LcreateShoppingChart} from "../logic/shoppingchart.logic.js";
import {LupdateShoppingChart} from "../logic/shoppingchart.logic.js";
import {LdeleteShoppingChart} from "../logic/shoppingchart.logic.js";


export const getAllShoppingChart = LgetAllShoppingChart;
export const getShoppingChartById = LgetShoppingChartById;
export const getShoppingChartByStatusId = LgetShoppingChartByStatusId;
export const createShoppingChart = LcreateShoppingChart;
export const updateShoppingChart = LupdateShoppingChart;
export const deleteShoppingChart = LdeleteShoppingChart;