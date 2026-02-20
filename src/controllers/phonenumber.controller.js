import { Router } from "express";
import {getAllPhoneNumber} from "../routes/phonenumber.routes.js";
import {getPhoneNumberById} from "../routes/phonenumber.routes.js";
import {getPhoneNumberByClienntId} from "../routes/phonenumber.routes.js";
import {createPhoneNumber} from "../routes/phonenumber.routes.js";
import {updatePhoneNumber} from "../routes/phonenumber.routes.js";
import {deletePhoneNumber} from "../routes/phonenumber.routes.js";

const router = Router();

router.get("/phonenumber", getAllPhoneNumber);

router.get("/phonenumber/:id", getPhoneNumberById);

router.get("/phonenumber/client/:clientid", getPhoneNumberByClienntId);

router.post("/phonenumber", createPhoneNumber);

router.put("/phonenumber", updatePhoneNumber);

router.delete("/phonenumber/:id", deletePhoneNumber);

export default router;