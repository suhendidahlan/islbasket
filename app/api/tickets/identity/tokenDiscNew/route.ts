import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { itemsTokenDisc, ticket } from "@prisma/client";

export async function POST(req: NextRequest) {
  const { token, idUser, ticket } = await req.json();

  await prisma.itemsTokenDisc.updateMany({
    where: { booked: idUser, isActive: true },
    data: { booked: "" },
  });

  let tokenDisc;
  let resToken;

  if (idUser) {
    if (token) {
      const disc = await prisma.tokenDisc.findUnique({
        where: { token },
      });
      if (disc) {
        if (disc?.forProduct === "all") {
          const itms = await prisma.itemsTokenDisc.findMany({
            where: { idToken: disc.id, isActive: true, booked: "" },
          });
          if (itms.length > 0) {
            const items = itms.slice(0, ticket.length);
            if (ticket.length > itms.length) {
              tokenDisc = {};
              resToken =
                "Jumlah Produk melebihi jumlah token diskon yang tersedia.";
            } else {
              // success
              items.map(async (dt: itemsTokenDisc) => {
                try {
                  await prisma.itemsTokenDisc.update({
                    data: { booked: idUser },
                    where: { id: dt.id, isActive: true, booked: "" },
                  });
                } catch (error) {
                  tokenDisc = {};
                  resToken = "failed";
                }
              });
              tokenDisc = disc;
              resToken = "success";
            }
          } else {
            tokenDisc = {};
            resToken = "Token Diskon Tidak Tersedia.";
          }
        } else {
          const disItm = ticket.filter(
            (dt: ticket) => dt.idPertandingan === disc?.forProduct,
          );
          if (disItm.length > 0) {
            const itms = await prisma.itemsTokenDisc.findMany({
              where: { idToken: disc?.id, isActive: true, booked: "" },
            });
            if (itms.length > 0) {
              const items = itms.slice(0, disItm.length);
              if (disItm.length > itms.length) {
                tokenDisc = {};
                resToken =
                  "Jumlah Produk melebihi jumlah token diskon yang tersedia.";
              } else {
                // success
                items.map(async (dt: itemsTokenDisc) => {
                  try {
                    await prisma.itemsTokenDisc.update({
                      data: { booked: idUser },
                      where: { id: dt.id, isActive: true, booked: "" },
                    });
                  } catch (error) {
                    tokenDisc = {};
                    resToken = "failed";
                  }
                });
                tokenDisc = disc;
                resToken = "success";
              }
            } else {
              tokenDisc = {};
              resToken = "Token Diskon Tidak Tersedia.";
            }
          } else {
            tokenDisc = {};
            resToken = "Kupon Discount Tidak Sesuai.";
          }
        }
      } else {
        tokenDisc = {};
        resToken = "Kode Token Anda Salah.";
      }
    }
  } else {
    tokenDisc = {};
    resToken = "Anda belum memiliki akun.";
  }

  return NextResponse.json({
    tokenDisc,
    resToken,
  });
}
