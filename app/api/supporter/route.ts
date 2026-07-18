import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { babakSup, nilaiSup } from "@prisma/client";

interface Props {
  id: number;
  idTeam: string;
  logo: string;
  namaTim: string;
  jmlVote: number;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();
  const comp = await prisma.kompetisiSup.findFirst({
    orderBy: { createdAt: "desc" },
  });
  const pictures = await prisma.gambar.findMany();
  const yt = await prisma.youtube.findMany();
  let logo: nilaiSup[];
  let voting: babakSup[];
  const klasVote: Props[] = [];
  if (comp) {
    const log = await prisma.nilaiSup.findMany({
      where: { idKompetisi: comp?.id },
    });
    logo = log;
    const bbk = await prisma.babakSup.findMany({
      where: { idKompetisi: comp?.id, isVote: true },
    });
    voting = bbk;
    const babak = await prisma.babakSup.findFirst({
      where: { idKompetisi: comp.id },
    });
    if (babak) {
      const pVotes = await prisma.pVote.findMany({
        where: { idBabak: babak.id },
      });
      const tim = log.filter((dt) => dt.idBabak === babak.id);
      tim.map((tm, i) => {
        const jmlVote = pVotes.filter((jl) => jl.idTeam === tm.id);
        const teamKlas = {
          id: i,
          idTeam: tm.id,
          logo: tm.logo,
          namaTim: tm.namaTim,
          jmlVote: jmlVote.length,
        };
        klasVote.push(teamKlas);
      });
    }
  } else {
    logo = [];
    voting = [];
  }

  const poster = pictures.filter(
    (pc) => pc.kategori === "carousel" && pc.title === "posterSupporter",
  );
  const logoSponsorA = pictures.filter(
    (sp) => sp.kategori === "carousel" && sp.title === "sponsorA",
  );
  const followUs = pictures.filter(
    (fl) => fl.kategori === "followUs" && fl.title === "supporter",
  );

  const youtubeHome = yt.filter(
    (ytb) => ytb.kategori === "home" && ytb.title === "homeTVSupporter",
  );
  const youtubeList = yt.filter(
    (yl) => yl.kategori === "home" && yl.title === "supporter",
  );

  const produkSmt = await prisma.produkSmt.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return NextResponse.json({
    session,
    logo,
    poster,
    logoSponsorA,
    youtubeHome,
    youtubeList,
    produkSmt,
    followUs,
    voting,
    klasVote,
  });
}
