import { NextResponse, NextRequest } from "next/server";
import nodemailer from "nodemailer";

async function GET({ req, res }: { req: NextRequest; res: NextResponse }) {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      key: "fb5fb8d5084dc4227bea565c62e63638",
    },
  };

  await fetch(
    "https://rajaongkir.komerce.id/api/v1/destination/province",
    options
  )
    .then((res) => res.json())
    .then((res) => console.log(res))
    .catch((err) => console.error(err));
}
