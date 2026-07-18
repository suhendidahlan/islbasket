import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

interface Props {
  id: string;
  logo: string;
  title: string;
  jenis: string;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("jenis");
  const session = await auth();
  const kompetisi: Props[] = [];
  if (query) {
    if (query === "main") {
      const komp = await prisma.kompetisi.findMany();
      komp.map((item) => {
        const comp = {
          id: item.id,
          logo: item.logo,
          title: item.title,
          jenis: query,
        };
        kompetisi.push(comp);
      });
    } else if (query === "supporter") {
      const komp = await prisma.kompetisiSup.findMany();
      komp.map((item) => {
        const comp = {
          id: item.id,
          logo: item.logo,
          title: item.title,
          jenis: query,
        };
        kompetisi.push(comp);
      });
    } else if (query === "dance") {
      const komp = await prisma.kompetisiDance.findMany();
      komp.map((item) => {
        const comp = {
          id: item.id,
          logo: item.logo,
          title: item.title,
          jenis: query,
        };
        kompetisi.push(comp);
      });
    }
  }

  return NextResponse.json({
    session,
    kompetisi,
  });
}
