import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import { ticket, transaksi } from "@prisma/client";

const Auth = nextBase64.encode(
  `${process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY}` + ":",
);
const fetchTrans = async (id: string) => {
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
  return requestData;
};

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session: any = await auth();
  let transaksi: transaksi[];
  let tickets: ticket[];

  if (search) {
    const tr = await prisma.transaksi.findMany({
      where: {
        email: search,
        statusBayar: "Menunggu Pembayaran",
        metodeBayar: "online",
        jenisProduk: "ticket",
      },
    });
    if (tr.length > 0) {
      tr.map(async (item) => {
        const transFetch = await fetchTrans(item.id);
        if (transFetch.status_code === "200") {
          try {
            await prisma.transaksi.update({
              where: { id: item.id },
              data: {
                statusBayar: "Lunas",
                pelunas: "midtrans",
              },
            });

            await prisma.ticket.updateMany({
              where: { idTransaksi: item.id },
              data: {
                statusBayar: "Lunas",
                pelunas: "midtrans",
                isActive: true,
              },
            });
          } catch (error) {
            return { message: "failed" };
          }
        }
      });
    }
    const updateTrans = await prisma.transaksi.findMany({
      where: {
        email: search,
        jenisProduk: "ticket",
        statusBayar: { not: "pendahuluan" },
      },
      orderBy: { createdAt: "desc" },
    });
    transaksi = updateTrans;
    tickets = await prisma.ticket.findMany({
      where: { email: search },
    });
  } else {
    transaksi = [];
    tickets = [];
  }

  return NextResponse.json({ session, transaksi, tickets });
}
