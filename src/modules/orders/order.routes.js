import { Router } from "express";
import authenticate from "../../middleware/authenticate.js";
import authorize from "../../middleware/authorize.js";
import validate from "../../middleware/validate.js";
import {
  createOrderController,
  getOrderController,
  listOrdersController,
  updateOrderStatusController,
} from "./order.controller.js";
import {
  orderIdSchema,
  orderStatusSchema,
} from "./order.validation.js";

const router = Router();
const adminOnly = [authenticate, authorize("admin")];

router.post("/", authenticate, createOrderController);
router.get("/", authenticate, listOrdersController);
router.patch(
  "/:id/status",
  ...adminOnly,
  validate(orderIdSchema, "params"),
  validate(orderStatusSchema),
  updateOrderStatusController,
);
router.get(
  "/:id",
  authenticate,
  validate(orderIdSchema, "params"),
  getOrderController,
);

export default router;