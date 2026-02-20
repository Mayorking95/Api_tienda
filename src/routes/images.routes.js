import {LgetAllImages} from "../logic/images.logic.js";
import {LgetImageById} from "../logic/images.logic.js";
import {LgetImageByProductId} from "../logic/images.logic.js";
import {LcreateImage} from "../logic/images.logic.js";
import {LupdateImage} from "../logic/images.logic.js";
import {LdeleteImage} from "../logic/images.logic.js";


export const getAllImages = LgetAllImages;
export const getImageById = LgetImageById;
export const getImageByProductId = LgetImageByProductId;
export const createImage = LcreateImage;
export const updateImage = LupdateImage;
export const deleteImage = LdeleteImage;