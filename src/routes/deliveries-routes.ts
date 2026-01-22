import { Router } from "express";

import { DeliveriesControllers } from "@/controllers/deliveries-controller";

import { ensureAuthenticated } from "@/middleware/ensure-authenticated";

const deliveriesRoutes = Router()
const deliveriesControllers = new DeliveriesControllers()

deliveriesRoutes.use(ensureAuthenticated)
deliveriesRoutes.post("/", deliveriesControllers.create)

export { deliveriesRoutes }