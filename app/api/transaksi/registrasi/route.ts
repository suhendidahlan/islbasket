import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import nextBase64 from "next-base64";
import { transaksi } from "@prisma/client";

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

export async function GET() {
  const session: any = await auth();
  let transaksi: transaksi[];

  if (session) {
    const tr = await prisma.transaksi.findMany({
      where: {
        idUser: session.user.id,
        statusBayar: "Menunggu Pembayaran",
        metodeBayar: "online",
        jenisProduk: "registrasi",
      },
    });
    if (tr.length > 0) {
      tr.map(async (item) => {
        const transFetch = await fetchTrans(item.id);
        if (transFetch.status_code === "200") {
          try {
            const trans = await prisma.transaksi.update({
              where: { id: item.id },
              data: {
                statusBayar: "Lunas",
                pelunas: "midtrans",
              },
            });

            const team = await prisma.team.findUnique({
              where: { id: trans?.idProduk },
            });

            const bayar = team?.bayarJumlah || 0;
            const pay = trans?.total || 0;

            if (team) {
              await prisma.team.update({
                data: {
                  bayarJumlah: team ? pay * 0.5 + bayar : bayar,
                },
                where: { id: trans?.idProduk },
              });
            }
          } catch (error) {
            return { message: "failed" };
          }
        }
      });
    }
    const updateTrans = await prisma.transaksi.findMany({
      where: { idUser: session.user.id, jenisProduk: "registrasi" },
      orderBy: { createdAt: "desc" },
    });
    transaksi = updateTrans;
  } else {
    transaksi = [];
  }

  return NextResponse.json({ session, transaksi });
}
