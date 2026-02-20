import { Router } from "express";
import {getAllUser} from "../routes/user.routes.js";
import {getUserById} from "../routes/user.routes.js";
import {getUserByClientId} from "../routes/user.routes.js";
import {createUser} from "../routes/user.routes.js";
import {updateUser} from "../routes/user.routes.js";
import {deleteUser} from "../routes/user.routes.js";

const router = Router();

router.get("/user", getAllUser);

router.get("/user/:id", getUserById);

router.get("/user/client/:clientid", getUserByClientId);

router.post("/user", createUser);

router.put("/user", updateUser);

router.delete("/user/:id", deleteUser);

export default router;