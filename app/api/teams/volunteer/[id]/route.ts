import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { referee, volunteer } from "@prisma/client";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");
  const session = await auth();
  let com;
  let reg;
  let volunteer: volunteer[];
  if (search) {
    const region = await prisma.kategoriRegional.findUnique({
      where: { id: search },
    });
    reg = region;
    if (region) {
      const kom = await prisma.kompetisi.findUnique({
        where: { id: region.idKompetisi },
      });
      com = kom;
      const ref = await prisma.volunteer.findMany({
        where: { idRegional: region.id, statusVerif: "lolos" },
      });
      volunteer = ref;
    } else {
      com = {};
      volunteer = [];
    }
  } else {
    com = {};
    reg = {};
    volunteer = [];
  }

  return NextResponse.json({
    session,
    com,
    reg,
    volunteer,
  });
}
