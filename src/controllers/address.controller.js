import { Router } from "express";
import {getAllAddress} from "../routes/address.routes.js";
import {getAddressById} from "../routes/address.routes.js";
import {getAddressByClientId} from "../routes/address.routes.js";
import {createAddress} from "../routes/address.routes.js";
import {updateAddress} from "../routes/address.routes.js";
import {deleteAddress} from "../routes/address.routes.js";

const router = Router();

router.get("/address", getAllAddress);

router.get("/address/:id", getAddressById);

router.get("/address/client/:clientId", getAddressByClientId);

router.post("/address", createAddress);

router.put("/address", updateAddress);

router.delete("/address/:id", deleteAddress);

export default router;