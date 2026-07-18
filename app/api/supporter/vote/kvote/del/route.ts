import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idVoter = searchParams.get("idVoter");
  const pilihan = searchParams.get("pilihan");
  let res;
  if (idVoter) {
    if (pilihan) {
      if (pilihan === "delA") {
        try {
          await prisma.kVote.update({
            data: {
              idTeamA: "",
              timA: "",
              sekolahA: "",
            },
            where: {
              id: idVoter,
            },
          });
        } catch (error) {
          res = "failed";
        }
        res = "success";
      } else if (pilihan === "delB") {
        try {
          await prisma.kVote.update({
            data: {
              idTeamB: "",
              timB: "",
              sekolahB: "",
            },
            where: {
              id: idVoter,
            },
          });
        } catch (error) {
          res = "failed";
        }
      } else if (pilihan === "delC") {
        try {
          await prisma.kVote.update({
            data: {
              idTeamC: "",
              timC: "",
              sekolahC: "",
            },
            where: {
              id: idVoter,
            },
          });
        } catch (error) {
          res = "failed";
        }
      }
    }
  }
  return NextResponse.json({ res });
}
