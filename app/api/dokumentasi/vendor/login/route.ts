import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pemain } from "@prisma/client";
import { auth } from "@/auth";

export async function POST(req: NextRequest) {
  const { idVendor, password } = await req.json();
  let res;
  if (idVendor && password) {
    const vendor = await prisma.vendorDok.findUnique({
      where: { id: idVendor },
    });
    if (vendor) {
      if (vendor.kodeAkses === password) {
        res = "success";
      } else {
        res = "failed";
      }
    } else {
      res = "no vendor";
    }
  } else {
    res = "no data";
  }

  return NextResponse.json({ res });
}
