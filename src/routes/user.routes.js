import {LgetAllUser} from "../logic/user.logic.js";
import {LgetUserById} from "../logic/user.logic.js";
import {LgetUserByClientId} from "../logic/user.logic.js";
import {LcreateUser} from "../logic/user.logic.js";
import {LupdateUser} from "../logic/user.logic.js";
import {LdeleteUser} from "../logic/user.logic.js";


export const getAllUser = LgetAllUser;
export const getUserById = LgetUserById;
export const getUserByClientId = LgetUserByClientId;
export const createUser = LcreateUser;
export const updateUser = LupdateUser;
export const deleteUser = LdeleteUser;