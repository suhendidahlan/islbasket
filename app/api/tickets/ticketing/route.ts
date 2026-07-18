import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { getDataYoutubeTicket } from "@/components/dashboard/youtube/data";
import { getDataLogoSponsor } from "@/components/dashboard/picture/data";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  const session = await auth();
  let tiket;
  if (id) {
    const ticket = await prisma.ticket.findMany({
      where: { idTransaksi: id },
      orderBy: { createdAt: "desc" },
    });
    tiket = ticket;
  }
  const sponsorA = await getDataLogoSponsor("sponsorA");
  const sponsorB = await getDataLogoSponsor("sponsorB");
  const sponsorC = await getDataLogoSponsor("sponsorC");
  const supportedA = await getDataLogoSponsor("supportedA");
  const supportedB = await getDataLogoSponsor("supportedB");
  const supportedC = await getDataLogoSponsor("supportedC");

  return NextResponse.json({
    session,
    tiket,
    sponsorA,
    sponsorB,
    sponsorC,
    supportedA,
    supportedB,
    supportedC,
  });
}
