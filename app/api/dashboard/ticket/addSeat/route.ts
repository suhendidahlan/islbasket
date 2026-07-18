import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { idKat, catEdit, titleSeat, qtySeat } = await req.json();
  const qty = parseInt(qtySeat);
  let res;
  if (idKat) {
    const cat = await prisma.kategoriTiket.findUnique({
      where: { id: idKat },
    });
    if (catEdit === "add") {
      if (cat) {
        if (cat?.seatCat === "seat") {
          const seat = Array.from({ length: qty }).map((item, no) => ({
            idKompetisi: cat?.idKompetisi,
            idRegional: cat?.idRegional,
            idNomorTanding: cat?.idNomorTanding,
            idHari: cat?.idHari,
            idBabak: cat?.idBabak,
            idPertandingan: cat?.idPertandingan,
            idKategoriTiket: idKat,
            title: titleSeat + " - " + (no + 1),
          }));
          try {
            await prisma.nomorSeat.createMany({
              data: seat,
            });
          } catch (error) {
            res = "failed";
          }
          res = "success";
        } else if (cat?.seatCat === "non") {
          const adaSeat = await prisma.nomorSeat.findFirst({
            where: { idKategoriTiket: cat.id },
          });
          if (adaSeat) {
            const jmlCur = adaSeat.jmlNonSeatJual;
            try {
              await prisma.nomorSeat.update({
                data: {
                  jmlNonSeatJual: jmlCur + qty,
                },
                where: {
                  id: adaSeat.id,
                },
              });
            } catch (error) {
              res = "failed";
            }
            res = "success";
          } else {
            try {
              await prisma.nomorSeat.create({
                data: {
                  idKompetisi: cat.idKompetisi,
                  idRegional: cat.idRegional,
                  idNomorTanding: cat.idNomorTanding,
                  idHari: cat.idHari,
                  idBabak: cat.idBabak,
                  idPertandingan: cat.idPertandingan,
                  idKategoriTiket: idKat,
                  title: titleSeat,
                  jmlNonSeatJual: qty,
                },
              });
            } catch (error) {
              res = "failed";
            }
            res = "success";
          }
        }
      } else {
        res = "failed";
      }
    }
  }

  return NextResponse.json({
    res,
  });
}
