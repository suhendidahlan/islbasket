import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id") || "";
  const {
    idKompetisi,
    idRegional,
    idNomorTanding,
    idBabak,
    idPemain,
    menit,
    option,
    idTeamA,
    idTeamB,
  } = await req.json();

  let res;
  if (id) {
    const pemain = await prisma.pemain.findUnique({
      where: { id: idPemain },
    });

    if (option === "Score") {
      const scorerP = await prisma.scorer.create({
        data: {
          idKompetisi,
          idRegional,
          idNomorTanding,
          idBabak,
          idPertandingan: id,
          idTeam: pemain?.idTeam || "",
          idPemain,
          foto: pemain?.keyFoto || "/user.jpg",
          nama: pemain?.nama || "",
          menit,
          jenis: "scored",
        },
      });
      if (pemain?.idTeam === idTeamA) {
        await prisma.bobol.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: idTeamB,
            menit,
            idScorer: scorerP.id,
          },
        });
      } else {
        await prisma.bobol.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: idTeamA,
            menit,
            idScorer: scorerP.id,
          },
        });
      }
      res = "success";
    } else if (option === "Own") {
      if (pemain?.idTeam === idTeamA) {
        const scorerP = await prisma.scorer.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: idTeamB,
            idPemain,
            foto: pemain?.keyFoto || "/user.jpg",
            nama: pemain?.nama || "",
            menit: "(OG) " + menit,
            jenis: "owned",
          },
        });
        await prisma.bobol.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: idTeamA,
            menit,
            idScorer: scorerP.id,
          },
        });
      } else {
        const scorerP = await prisma.scorer.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: idTeamA,
            idPemain,
            foto: pemain?.keyFoto || "/user.jpg",
            nama: pemain?.nama || "",
            menit: "(OG) " + menit,
            jenis: "owned",
          },
        });
        await prisma.bobol.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: idTeamB,
            menit,
            idScorer: scorerP.id,
          },
        });
      }
      res = "success";
    } else if (option === "Yellow") {
      try {
        await prisma.yellowCard.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: pemain?.idTeam || "",
            idPemain,
            foto: pemain?.keyFoto || "/user.jpg",
            nama: pemain?.nama || "",
            menit,
            status: "Belum Lunas",
          },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
    } else if (option === "Foul") {
      try {
        await prisma.fouls.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: pemain?.idTeam || "",
            idPemain,
            foto: pemain?.keyFoto || "/user.jpg",
            nama: pemain?.nama || "",
            menit,
          },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
    } else {
      try {
        await prisma.redCard.create({
          data: {
            idKompetisi,
            idRegional,
            idNomorTanding,
            idBabak,
            idPertandingan: id,
            idTeam: pemain?.idTeam || "",
            idPemain,
            foto: pemain?.keyFoto || "/user.jpg",
            nama: pemain?.nama || "",
            menit,
            status: "Belum Lunas",
          },
        });
      } catch (error) {
        res = "failed";
      }
      res = "success";
    }
  } else {
    res = "failed";
  }

  return NextResponse.json({ res });
}
