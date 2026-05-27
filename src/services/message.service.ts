import { prisma } from "../lib/prisma";
import { cloudinary } from "../lib/cloudinary";

export const getAllContacts = async (userId: number) => {
  const contacts = await prisma.user.findMany({
    where: {
      id: {
        not: userId,
      },
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      profilePicture: true,
    },
  });

  return contacts;
};

export const getRelatedContacts = async (userId: number) => {
  const contacts = await prisma.user.findMany({
    where: {
      OR: [
        { receivedMessages: { some: { senderId: userId } } },
        { sentMessages: { some: { receiverId: userId } } },
      ],
      NOT: { id: userId },
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      profilePicture: true,
      receivedMessages: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: { createdAt: true },
      },
      sentMessages: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: { createdAt: true },
      },
    },
  });

  const getLatest = (contact: (typeof contacts)[number]) =>
    Math.max(
      contact.receivedMessages[0]?.createdAt?.getTime() ?? 0,
      contact.sentMessages[0]?.createdAt?.getTime() ?? 0
    );

  return contacts.sort((a, b) => getLatest(b) - getLatest(a));
};

export const getMessagesByContactId = async (
  userId: number,
  contactId: number
) => {
  const messages = await prisma.message.findMany({
    where: {
      OR: [
        {
          senderId: userId,
          receiverId: contactId,
        },
        {
          senderId: contactId,
          receiverId: userId,
        },
      ],
    },
    orderBy: { createdAt: "asc" },
  });

  return messages;
};

export const createNewMessage = async (
  senderId: number,
  receiverId: number,
  text: string,
  image?: string
) => {
  let imageUrl: string | undefined;

  if (image) {
    const uploadResponse = await cloudinary.uploader.upload(image);
    imageUrl = uploadResponse.secure_url;
  }

  return await prisma.message.create({
    data: {
      senderId,
      receiverId,
      text: text || "",
      image: imageUrl,
    },
  });
};
