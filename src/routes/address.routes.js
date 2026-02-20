import {LgetAllAddress} from "../logic/address.logic.js";
import {LgetAddressById} from "../logic/address.logic.js";
import {LgetAddressByClientId} from "../logic/address.logic.js";
import {LcreateAddress} from "../logic/address.logic.js";
import {LupdateAddress} from "../logic/address.logic.js";
import {LdeleteAddress} from "../logic/address.logic.js";


export const getAllAddress = LgetAllAddress;
export const getAddressById = LgetAddressById;
export const getAddressByClientId = LgetAddressByClientId;
export const createAddress = LcreateAddress;
export const updateAddress = LupdateAddress;
export const deleteAddress = LdeleteAddress;

