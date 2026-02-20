import { Router } from "express";
import {getAllMasterData} from "../routes/masterdata.routes.js";
import {getMasterDataById} from "../routes/masterdata.routes.js";
import {createMasterData} from "../routes/masterdata.routes.js";
import {updateMasterData} from "../routes/masterdata.routes.js";
import {deleteMasterData} from "../routes/masterdata.routes.js";

const router = Router();

router.get("/masterdata", getAllMasterData);

router.get("/masterdata/:id", getMasterDataById);

router.post("/masterdata", createMasterData);

router.put("/masterdata", updateMasterData);

router.delete("/masterdata/:id", deleteMasterData);

export default router;