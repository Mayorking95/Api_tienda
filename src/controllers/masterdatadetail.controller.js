import { Router } from "express";
import {getAllMasterDataDetail} from "../routes/masterdatadetail.routes.js";
import {getMasterDataDetailById} from "../routes/masterdatadetail.routes.js";
import {getMasterDataDetailByMasterDataId} from "../routes/masterdatadetail.routes.js";
import {createMasterDataDetail} from "../routes/masterdatadetail.routes.js";
import {updateMasterDataDetail} from "../routes/masterdatadetail.routes.js";
import {deleteMasterDataDetail} from "../routes/masterdatadetail.routes.js";

const router = Router();

router.get("/masterdatadetail", getAllMasterDataDetail);

router.get("/masterdatadetail/:id", getMasterDataDetailById);

router.get("/masterdatadetail/masterdata/:masterdataid", getMasterDataDetailByMasterDataId);

router.post("/masterdatadetail", createMasterDataDetail);

router.put("/masterdatadetail", updateMasterDataDetail);

router.delete("/masterdatadetail/:id", deleteMasterDataDetail);

export default router;