import { z } from "zod";

export const sendMessageBodySchema = z
  .object({
    text: z.string().trim().min(1, "Message cannot be empty").optional(),
    image: z.string().optional(),
  })
  .refine((data) => data.text || data.image, {
    message: "Text or image is required.",
    path: ["text"],
  });

export const sendMessageParamsSchema = z.object({
  id: z
    .string()
    .refine((val) => !isNaN(Number(val)), "ID must be a valid number")
    .transform((val) => Number(val))
    .pipe(z.number().positive()),
});

export type SendMessageBody = z.infer<typeof sendMessageBodySchema>;
export type SendMessageParams = z.infer<typeof sendMessageParamsSchema>;
