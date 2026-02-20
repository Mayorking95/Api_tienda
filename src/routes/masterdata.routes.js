import {LgetAllMasterData} from "../logic/masterdata.logic.js";
import {LgetMasterDataById} from "../logic/masterdata.logic.js";
import {LcreateMasterData} from "../logic/masterdata.logic.js";
import {LupdateMasterData} from "../logic/masterdata.logic.js";
import {LdeleteMasterData} from "../logic/masterdata.logic.js";


export const getAllMasterData = LgetAllMasterData;
export const getMasterDataById = LgetMasterDataById;
export const createMasterData = LcreateMasterData;
export const updateMasterData = LupdateMasterData;
export const deleteMasterData = LdeleteMasterData;