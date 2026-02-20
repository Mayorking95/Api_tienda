import { Router } from "express";
import {getAllClients} from "../routes/clients.routes.js";
import {getClientById} from "../routes/clients.routes.js";
import {createClient} from "../routes/clients.routes.js";
import {updateClient} from "../routes/clients.routes.js";
import {deleteClient} from "../routes/clients.routes.js";

const router = Router();

router.get("/client", getAllClients);

router.get("/client/:id", getClientById);

router.post("/client", createClient);

router.put("/client", updateClient);

router.delete("/client/:id", deleteClient);

export default router;