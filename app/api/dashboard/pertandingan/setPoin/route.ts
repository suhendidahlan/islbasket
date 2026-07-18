import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { idPrtPoin, idTeamPoin, optionPoin } = await req.json();
  const prt = await prisma.pertandingan.findUnique({
    where: { id: idPrtPoin },
  });
  let res;
  let poin;
  if (optionPoin === "tambah") {
    if (prt) {
      try {
        await prisma.poin.create({
          data: {
            idKompetisi: prt.idKompetisi,
            idRegional: prt.idRegional,
            idNomorTanding: prt.idNomorTanding,
            idBabak: prt.idBabak,
            idPertandingan: prt.id,
            idTeam: idTeamPoin,
            idTeamKlas: idTeamPoin,
          },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
      poin = await prisma.poin.findMany({
        where: { idPertandingan: prt.id },
      });
    }
  } else {
    const poinDel = await prisma.poin.findFirst({
      where: { idPertandingan: idPrtPoin, idTeam: idTeamPoin },
    });
    if (poinDel) {
      try {
        await prisma.poin.delete({
          where: { id: poinDel.id },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
      poin = await prisma.poin.findMany({
        where: { idPertandingan: idPrtPoin },
      });
    }
  }

  return NextResponse.json({ res, poin });
}
