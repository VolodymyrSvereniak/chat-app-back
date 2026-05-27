import express from "express";
import { validate } from "../middlewares/validate";
import { protectedRoute } from "../middlewares/auth";
import { asyncHandler } from "../utils/asyncHandler";
import {
  getContacts,
  getRelatedContacts,
  getMessages,
  sendMessage,
} from "../controllers/message.controller";
import {
  sendMessageBodySchema,
  sendMessageParamsSchema,
} from "../schemas/messages.schema";

const router = express.Router();

router.use(protectedRoute);

router.get("/contacts", asyncHandler(getContacts));
router.get("/chats", asyncHandler(getRelatedContacts));
router.get("/:id", asyncHandler(getMessages));
router.post(
  "/send/:id",
  validate(sendMessageParamsSchema, "params"),
  validate(sendMessageBodySchema, "body"),
  asyncHandler(sendMessage)
);

export default router;
