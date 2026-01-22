import { Router } from "express";

import { DeliveriesControllers } from "@/controllers/deliveries-controller";
import { DeliveriesStatusControllers } from "@/controllers/deliveries-status-controller";

import { ensureAuthenticated } from "@/middleware/ensure-authenticated";
import { verifyUserAuthorization } from "@/middleware/verifyUserAuthorization";

const deliveriesRoutes = Router()
const deliveriesControllers = new DeliveriesControllers()
const deliveriesStatusControllers = new DeliveriesStatusControllers()

//First we authenticate, then we authorize(Only sale role, in this case)
deliveriesRoutes.use(ensureAuthenticated, verifyUserAuthorization(["sale"]))
deliveriesRoutes.post("/", deliveriesControllers.create)
deliveriesRoutes.get("/", deliveriesControllers.index)

deliveriesRoutes.patch("/:id/status", deliveriesStatusControllers.update)

export { deliveriesRoutes }