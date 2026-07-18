"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataById, getDataByTicketId } from "@/components/scan/data";

//SCHEMA
const UploadSchemaTiket = z.object({
  id_ticket: z.string().min(1),
});

const UploadSchemaTiketInput = z.object({
  id_ticket: z.string().min(1),
});

// GATE TICKET SCANNING

export const scanTicketGate = async (
  prevState: unknown,
  formData: FormData
) => {
  const validatedFields = UploadSchemaTiket.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { id_ticket } = validatedFields.data;

  const data = await getDataById(id_ticket);
  if (!data) return redirect("/dashboard/scannerTicket/no-data");

  if (data.isActive == true) {
    try {
      await prisma.ticket.update({
        data: {
          isActive: false,
        },
        where: { id: id_ticket },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }
    revalidatePath("/dashboard/scannerTicket/success");
    redirect("/dashboard/scannerTicket/success");
  } else if (data.isActive == false) {
    redirect("/dashboard/scannerTicket/failed");
  }
};

export const scanTicketGateInput = async (
  prevState: unknown,
  formData: FormData
) => {
  const validatedFields = UploadSchemaTiketInput.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { id_ticket } = validatedFields.data;

  const data = await getDataByTicketId(id_ticket);
  if (!data) return redirect("/dashboard/scannerTicket/no-data");

  if (data.isActive == true) {
    try {
      await prisma.ticket.update({
        data: {
          isActive: false,
        },
        where: { id: id_ticket },
      });
    } catch (error) {
      return { message: "Failed to update data" };
    }
    revalidatePath("/dashboard/scannerTicket/success");
    redirect("/dashboard/scannerTicket/success");
  } else if (data.isActive == false) {
    redirect("/dashboard/scannerTicket/failed");
  }
};
