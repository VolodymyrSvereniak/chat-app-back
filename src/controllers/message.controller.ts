import { Request, Response } from "express";
import {
  getAllContacts,
  getMessagesByContactId,
  createNewMessage,
} from "../services/message.service";

export const getContacts = async (
  req: Request,
  res: Response
): Promise<void> => {
  const userId = Number((req as any).user.id);

  const contacts = await getAllContacts(userId);

  res.status(200).json({ contacts });
};

export const getRelatedContacts = async (
  req: Request,
  res: Response
): Promise<void> => {

};

export const getMessages = async (
  req: Request,
  res: Response
): Promise<void> => {
  const userId = Number((req as any).user.id);
  const contactId = Number(req.params.id);

  const messages = await getMessagesByContactId(userId, contactId);

  res.status(200).json(messages);
};

export const sendMessage = async (req: Request, res: Response) => {
  const { text, image } = req.body;
  const { id: receiverId } = req.params as any;
  const senderId = req.user!.id;

  if (senderId === receiverId) {
    return res.status(400).json({ message: "You cannot message yourself" });
  }

  const newMessage = await createNewMessage(senderId, receiverId, text, image);

  res.status(201).json(newMessage);
};
