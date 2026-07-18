import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idMatch = searchParams.get("idMatch") || "";
  const { catRef, idRef } = await req.json();

  let res;
  let matchRef;
  if (idMatch) {
    if (catRef === "add") {
      if (idRef) {
        const ref = await prisma.referee.findUnique({
          where: { id: idRef },
        });
        if (ref) {
          try {
            await prisma.matchRef.create({
              data: {
                idKompetisi: ref.idKompetisi,
                idRegional: ref.idRegional,
                idPertandingan: idMatch,
                idReferee: ref.id,
                foto: ref.keyFoto,
                nama: ref.nama || "",
                jabatan: ref.jabatan,
              },
            });
          } catch (error) {
            res = "failed";
          }
          res = "success";
          matchRef = await prisma.matchRef.findMany({
            where: { idPertandingan: idMatch },
          });
        }

        res = "success";
      }
    } else {
      try {
        await prisma.matchRef.delete({
          where: { id: idRef },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
      matchRef = await prisma.matchRef.findMany({
        where: { idPertandingan: idMatch },
      });
    }
  } else {
    res = "failed";
  }

  return NextResponse.json({ res, matchRef });
}
