import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { babakDance, teamDance } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();
  const pictures = await prisma.gambar.findMany();
  const yt = await prisma.youtube.findMany();
  const comp = await prisma.kompetisiDance.findFirst({
    orderBy: { createdAt: "desc" },
  });
  let logo: teamDance[];
  let voting: babakDance[];
  if (comp) {
    const log = await prisma.teamDance.findMany({
      where: { idKompetisi: comp?.id },
    });
    logo = log;
    const bbk = await prisma.babakDance.findMany({
      where: { idKompetisi: comp?.id, isVote: true },
    });
    voting = bbk;
  } else {
    logo = [];
    voting = [];
  }

  const newsList = await prisma.artikel.findMany({
    orderBy: { createdAt: "desc" },
    take: 4,
  });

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
    comp,
    newsList,
    youtubeHome,
    youtubeList,
    produkSmt,
    followUs,
    voting,
  });
}
