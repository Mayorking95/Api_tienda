import {LgetAllClients} from "../logic/clients.logic.js";
import {LgetClientById} from "../logic/clients.logic.js";
import {LcreateClient} from "../logic/clients.logic.js";
import {LupdateClient} from "../logic/clients.logic.js";
import {LdeleteClient} from "../logic/clients.logic.js";


export const getAllClients = LgetAllClients;
export const getClientById = LgetClientById;
export const createClient = LcreateClient;
export const updateClient = LupdateClient;
export const deleteClient = LdeleteClient;