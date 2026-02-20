import {LgetAllProduct} from "../logic/product.logic.js";
import {LgetProductById} from "../logic/product.logic.js";
import {LgetProductByClientId} from "../logic/product.logic.js";
import {LcreateProduct} from "../logic/product.logic.js";
import {LupdateProduct} from "../logic/product.logic.js";
import {LdeleteProduct} from "../logic/product.logic.js";


export const getAllProduct = LgetAllProduct;
export const getProductById = LgetProductById;
export const getProductByClientId = LgetProductByClientId;
export const createProduct = LcreateProduct;
export const updateProduct = LupdateProduct;
export const deleteProduct = LdeleteProduct;