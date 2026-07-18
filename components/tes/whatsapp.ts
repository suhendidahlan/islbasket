"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import axios from "axios";
//SCHEMA

const UploadSchema = z.object({
  noTelp: z.string().min(1),
});

const EditSchema = z.object({
  title: z.string().min(1),
  subTitle: z.string().min(1),
  deskripsi: z.string().min(1),
  logo: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  poster: z
    .any()
    .refine((file) => file.size === 0 || file.type.startsWith("image/"), {
      message: "only images are allowed",
    })
    .refine((file) => file.size < 1000000, {
      message: "image must less than 1MB",
    })
    .optional(),
  isActivePoster: z.string().min(1),
});

//STORE

export const storeDataTesWA = async (
  prevState: unknown,
  formData: FormData
) => {
  const validatedFields = UploadSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { noTelp } = validatedFields.data;

  const response = await axios({
    url: `https://graph.facebook.com/v22.0/720015844519770/messages`,
    method: `post`,
    headers: {
      Authorization: `Bearer ${process.env.WA_TOKEN}`,
      "Content-Type": "application/json",
    },
    data: JSON.stringify({
      messaging_product: `whatsapp`,
      to: noTelp,
      type: `text`,
      text: {
        body:
          "Hello Nama Saya Suhendi Dahlan" + " " + "https://premierleague.com",
      },
    }),
  });
};
