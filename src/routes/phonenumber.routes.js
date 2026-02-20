import {LgetAllPhoneNumber} from "../logic/phonenumber.logic.js";
import {LgetPhoneNumberById} from "../logic/phonenumber.logic.js";
import {LgetPhoneNumberByClientId} from "../logic/phonenumber.logic.js";
import {LcreatePhoneNumber} from "../logic/phonenumber.logic.js";
import {LupdatePhoneNumber} from "../logic/phonenumber.logic.js";
import {LdeletePhoneNumber} from "../logic/phonenumber.logic.js";


export const getAllPhoneNumber = LgetAllPhoneNumber;
export const getPhoneNumberById = LgetPhoneNumberById;
export const getPhoneNumberByClienntId = LgetPhoneNumberByClientId;
export const createPhoneNumber = LcreatePhoneNumber;
export const updatePhoneNumber = LupdatePhoneNumber;
export const deletePhoneNumber = LdeletePhoneNumber;