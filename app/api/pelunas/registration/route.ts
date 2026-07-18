import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const idUser = searchParams.get("idUser");
  let res;
  if (query) {
    const trans = await prisma.transaksi.findUnique({
      where: { idTransaksi: query, jenisProduk: "registrasi" },
    });
    if (trans) {
      if (idUser) {
        const team = await prisma.team.findUnique({
          where: { id: trans.idProduk },
        });
        if (team) {
          const admBayar = team.admJumlah;
          let adm;
          let statusLunas;
          if (trans.size === "dp") {
            adm = 0.5 * admBayar;
            statusLunas = "Belum Lunas";
          } else if (trans.size === "full") {
            adm = admBayar;
            statusLunas = "Lunas";
          } else {
            adm = admBayar;
            statusLunas = "Lunas";
          }
          try {
            await prisma.transaksi.update({
              data: {
                statusBayar: "Lunas",
                pelunas: idUser,
              },
              where: { idTransaksi: query },
            });
            await prisma.team.update({
              where: { id: team.id },
              data: {
                statusBayar: statusLunas,
                bayarJumlah: adm,
              },
            });
          } catch (error) {
            res = "failed";
          }

          res = "success";
        } else {
          res = "no team";
        }
      } else {
        res = "no user";
      }
    } else {
      res = "no trans";
    }
  } else {
    res = "no query";
  }

  return NextResponse.json({ res });
}
