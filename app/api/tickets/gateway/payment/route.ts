import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import nodemailer from "nodemailer";
import { sendMailNonCash } from "@/components/transaksi/tickets/sendMailNonCash";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const session: any = await auth();
  const id = searchParams.get("search") || "";
  const code = searchParams.get("code") || "";
  const status = searchParams.get("status") || "";

  const Auth = nextBase64.encode(
    `${process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY}` + ":",
  );

  let updateStatus;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_MIDTRANS_STATUS_URL}/${id}/status`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Basic ${Auth}`,
      },
    },
  );
  const requestData = await response.json();
  console.log(requestData);

  updateStatus = requestData.status_code;

  let res;

  if (status === "settlement" || requestData.status_code === "200") {
    await prisma.transaksi.update({
      where: { id },
      data: {
        statusBayar: "Lunas",
        pelunas: "midtrans",
      },
    });

    await prisma.ticket.updateMany({
      where: { idTransaksi: id },
      data: {
        statusBayar: "Lunas",
        pelunas: "midtrans",
        isActive: true,
      },
    });

    // SEND MAIL

    // const pesan: string =
    //   "Silahkan klik link berikut ini, untuk mengakses tiket online anda:" +
    //   process.env.SUHE_APPAREL_URL +
    //   "/ticket/ticketing/" +
    //   trans?.id;

    // const subject = "SBC FUTSAL 2025 TICKET";
    // const text = "SBC FUTSAL 2025 WITH SUPPORTIVE 4.0";
    // const fileSendMail = {
    //   pesan: pesan,
    //   email: trans?.email || "",
    //   subject: subject,
    //   text: text,
    // };
    // await sendMailNonCash(fileSendMail);

    //
    res = "success";
  } else {
    await prisma.transaksi.update({
      where: { id },
      data: { statusBayar: "Gagal" },
    });
    const tickets = await prisma.ticket.findMany({
      where: { idTransaksi: id },
    });
    tickets.map(async (item) => {
      const catTiket = await prisma.kategoriTiket.findUnique({
        where: { id: item.idKategoriTiket },
      });
      const seat = await prisma.nomorSeat.findUnique({
        where: { id: item.idSeat },
      });
      if (!seat) redirect("/");
      if (catTiket?.seatCat === "seat") {
        await prisma.nomorSeat.update({
          data: { isActive: true },
          where: { id: item.idSeat },
        });
      } else {
        await prisma.nomorSeat.update({
          data: { jmlNonSeatBeli: seat.jmlNonSeatBeli - 1 },
          where: { id: item.idSeat },
        });
      }
    });
    await prisma.ticket.deleteMany({
      where: { idTransaksi: id },
    });
    res = "fail";
  }

  return NextResponse.json({ session, updateStatus, res });
};
