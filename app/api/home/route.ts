import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { team } from "@prisma/client";

interface Props {
  title: string;
  gambar: string;
  href: string;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("search");
  const session = await auth();

  const comp = await prisma.kompetisi.findMany({
    orderBy: { createdAt: "desc" },
    where: { isActivePoster: "on" },
  });
  const pict = await prisma.gambar.findMany();
  const ytube = await prisma.youtube.findMany();
  let logo: team[];
  const voting: Props[] = [];
  if (comp) {
    const log = await prisma.team.findMany({
      where: { statusVerif: "lolos" },
      take: 10,
      orderBy: { createdAt: "desc" },
    });
    logo = log;
    const pVote = await prisma.kategoriRegional.findMany({
      where: { isVote: true },
    });
    pVote.map((pv) => {
      const listPv = {
        title: `Pemain`,
        gambar: pv.poster,
        href: `/teams?search=${pv.id}`,
      };
      voting.push(listPv);
    });
    const supVote = await prisma.babakSup.findMany({
      where: { isVote: true },
    });
    supVote.map((sv) => {
      const listSv = {
        title: `Supporter`,
        gambar: sv.poster,
        href: `/supporter/vote/public?search=${sv.id}`,
      };
      voting.push(listSv);
    });
    const danceVote = await prisma.babakDance.findMany({
      where: { isVote: true },
    });
    danceVote.map((dv) => {
      const listDv = {
        title: `Dance`,
        gambar: dv.logo,
        href: `/dance/vote/public?search=${dv.id}`,
      };
      voting.push(listDv);
    });
  } else {
    logo = [];
  }
  const poster = pict.filter(
    (pct) => pct.kategori === "carousel" && pct.title === "posterHome",
  );
  const logoSponsorA = pict.filter(
    (dt) => dt.kategori === "carousel" && dt.title === "sponsorA",
  );

  const newsList = await prisma.artikel.findMany({
    orderBy: { createdAt: "desc" },
    take: 4,
  });
  const youtubeHome = ytube.filter(
    (dt) => dt.kategori === "home" && dt.title === "homeTV",
  );
  const youtubeList = ytube.filter(
    (dt) => dt.kategori === "home" && dt.title === "footer",
  );
  const produkSmt = await prisma.produkSmt.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });
  const followUs = pict.filter(
    (dt) => dt.kategori === "followUs" && dt.title === "home",
  );
  const ticket = pict.filter(
    (dt) => dt.kategori === "logo" && dt.title === "ticket",
  );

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
    ticket,
  });
}
