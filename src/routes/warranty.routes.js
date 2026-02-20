import {LgetAllWarranty} from "../logic/warranty.logic.js";
import {LgetWarrantyById} from "../logic/warranty.logic.js";
import {LgetWarrantyByProductId} from "../logic/warranty.logic.js";
import {LcreateWarranty} from "../logic/warranty.logic.js";
import {LupdateWarranty} from "../logic/warranty.logic.js";
import {LdeleteWarranty} from "../logic/warranty.logic.js";


export const getAllWarranty = LgetAllWarranty;
export const getWarrantyById = LgetWarrantyById;
export const getWarrantyByProductId = LgetWarrantyByProductId;
export const createWarranty = LcreateWarranty;
export const updateWarranty = LupdateWarranty;
export const deleteWarranty = LdeleteWarranty;