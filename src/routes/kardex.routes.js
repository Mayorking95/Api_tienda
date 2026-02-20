import {LgetAllKardex} from "../logic/kardex.logic.js";
import {LgetKardexById} from "../logic/kardex.logic.js";
import {LgetKardexByProductId} from "../logic/kardex.logic.js";
import {LcreateKardex} from "../logic/kardex.logic.js";
import {LupdateKardex} from "../logic/kardex.logic.js";
import {LdeleteKardex} from "../logic/kardex.logic.js";


export const getAllKardex = LgetAllKardex;
export const getKardexById = LgetKardexById;
export const getKardexByProductId = LgetKardexByProductId;
export const createKardex = LcreateKardex;
export const updateKardex = LupdateKardex;
export const deleteKardex = LdeleteKardex;