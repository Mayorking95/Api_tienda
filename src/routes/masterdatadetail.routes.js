import {LgetAllMasterDataDetail} from "../logic/masterdatadetail.logic.js";
import {LgetMasterDataDetailById} from "../logic/masterdatadetail.logic.js";
import {LgetMasterDataDetailByMasterDataId} from "../logic/masterdatadetail.logic.js";
import {LcreateMasterDataDetail} from "../logic/masterdatadetail.logic.js";
import {LupdateMasterDataDetail} from "../logic/masterdatadetail.logic.js";
import {LdeleteMasterDataDetail} from "../logic/masterdatadetail.logic.js";


export const getAllMasterDataDetail = LgetAllMasterDataDetail;
export const getMasterDataDetailById = LgetMasterDataDetailById;
export const getMasterDataDetailByMasterDataId = LgetMasterDataDetailByMasterDataId;
export const createMasterDataDetail = LcreateMasterDataDetail;
export const updateMasterDataDetail = LupdateMasterDataDetail;
export const deleteMasterDataDetail = LdeleteMasterDataDetail;