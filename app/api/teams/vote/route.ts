import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { pemainVote } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idPemain = searchParams.get("idPemain");
  const idUser = searchParams.get("idUser");

  let resVote;
  let idPemainVote;
  if (idUser && idPemain) {
    const user = await prisma.user.findUnique({
      where: { id: idUser },
    });
    const pemain = await prisma.pemain.findUnique({
      where: { id: idPemain },
    });
    const vtr = await prisma.pemainVote.findUnique({
      where: { idUser },
    });
    if (vtr) {
      try {
        await prisma.pemainVote.update({
          data: {
            idKompetisi: pemain?.idKompetisi || "",
            idRegional: pemain?.idRegional || "",
            idNomorTanding: pemain?.idNomorTanding || "",
            idTeam: pemain?.idTeam || "",
            idPemain,
            foto: pemain?.keyFoto || "/user.jpg",
            nama: pemain?.nama || "",
          },
          where: { idUser },
        });
        resVote = "success";
        idPemainVote = idPemain;
      } catch (error) {
        resVote = "failed";
        idPemainVote = "";
      }
    } else {
      try {
        await prisma.pemainVote.create({
          data: {
            idKompetisi: pemain?.idKompetisi || "",
            idRegional: pemain?.idRegional || "",
            idNomorTanding: pemain?.idNomorTanding || "",
            idUser,
            idTeam: pemain?.idTeam || "",
            idPemain,
            foto: pemain?.keyFoto || "/user.jpg",
            nama: pemain?.nama || "",
            email: user?.email || "",
          },
        });
        resVote = "success";
        idPemainVote = idPemain;
      } catch (error) {
        resVote = "failed";
        idPemainVote = "";
      }
    }
  } else {
    resVote = "failed";
    idPemainVote = "";
  }

  return NextResponse.json({
    resVote,
    idPemainVote,
  });
}
