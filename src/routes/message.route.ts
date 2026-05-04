import express from "express";
import { validate } from "../middlewares/validate";
import { protectedRoute } from "../middlewares/auth";
import { asyncHandler } from "../utils/asyncHandler";
import {
  getContacts,
  getMessages,
  sendMessage,
} from "../controllers/message.controller";
import {
  sendMessageBodySchema,
  sendMessageParamsSchema,
} from "../schemas/messages.schema";

const router = express.Router();

router.get("/contacts", protectedRoute, asyncHandler(getContacts));
// router.get("/chats", asyncHandler(getAllContacts));
router.get("/:id", protectedRoute, asyncHandler(getMessages));
router.post(
  "/send/:id",
  protectedRoute,
  validate(sendMessageParamsSchema, "params"),
  validate(sendMessageBodySchema, "body"),
  asyncHandler(sendMessage)
);

export default router;
