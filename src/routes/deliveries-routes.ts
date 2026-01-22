import { Router } from "express";

import { DeliveriesControllers } from "@/controllers/deliveries-controller";

import { ensureAuthenticated } from "@/middleware/ensure-authenticated";
import { verifyUserAuthorization } from "@/middleware/verifyUserAuthorization";

const deliveriesRoutes = Router()
const deliveriesControllers = new DeliveriesControllers()

//First we authenticate, then we authorize(Only sale role, in this case)
deliveriesRoutes.use(ensureAuthenticated, verifyUserAuthorization(["sale"]))
deliveriesRoutes.post("/", deliveriesControllers.create)
deliveriesRoutes.get("/", deliveriesControllers.index)

export { deliveriesRoutes }