import { NextRequest, NextResponse } from "next/server";
import midtransClient from "midtrans-client";
import { prisma } from "@/lib/prisma";

let snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY,
});

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";
  const trans = await prisma.transaksi.findUnique({
    where: { id },
  });

  let parameter = {
    transaction_details: {
      order_id: trans?.id,
      gross_amount: trans?.total,
    },
    item_details: [
      {
        price: trans?.total,
        quantity: 1,
        name: trans?.namaProduk,
        category: "product",
        brand: "SUHE Apparel",
      },
    ],
    customer_details: {
      first_name: trans?.nama,
      email: trans?.email,
      phone: trans?.noTelp,
    },
    callbacks: {
      finish: `${process.env.SUHE_APPAREL_URL}/transaksi/registrasi/statusPayment`,
      unfinish: `${process.env.SUHE_APPAREL_URL}/transaksi/registrasi/statusPayment`,
      error: `${process.env.SUHE_APPAREL_URL}/transaksi/registrasi/statusPayment`,
    },
  };

  const token = await snap.createTransactionToken(parameter);

  return NextResponse.json({ token });
}
