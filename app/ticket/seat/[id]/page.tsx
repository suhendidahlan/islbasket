import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getDataSeatByIdKategoriTiketTrue } from "@/components/dashboard/ticket/seat/data";
import { notFound, redirect } from "next/navigation";
import { getDataTiketById } from "@/components/ticket/id/data";
import CreateFormSeat from "@/components/ticket/identity/editFormSeat";
import { prisma } from "@/lib/prisma";
import NavbarTiket from "@/components/ticket/navbar/navbarTiket";
import { auth } from "@/auth";
import { getDataKategoriTiketById } from "@/components/dashboard/ticket/kategori/data";
import { getDataVenueTiketById } from "@/components/dashboard/ticket/venue/data";

const getDataSeatByIdMakeTrue = async (id: string) => {
  const result = await prisma.nomorSeat.findUnique({
    where: { id, isActive: false },
  });
  if (result) {
    await prisma.nomorSeat.update({
      data: {
        isActive: true,
      },
      where: { id },
    });
  }
};

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const session = await auth();
  if (!session) return redirect("/");
  const role: any = session?.user.role;
  const ticket = await getDataTiketById(params.id);
  if (!ticket) return notFound;
  await getDataSeatByIdMakeTrue(ticket.idSeat);
  const seatList = await getDataSeatByIdKategoriTiketTrue(
    ticket.idKategoriTiket
  );
  const kat = await getDataKategoriTiketById(ticket.idKategoriTiket);
  if (!kat) return null;
  const venue = await getDataVenueTiketById(kat.idVenueTiket);
  if (!venue) return null;

  return (
    <div className="">
      <NavbarTiket data={session} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="my-10">
        <div className="text-center font-bold">Pilih Seat</div>
        <div className="">
          <Image
            src={venue.gambar}
            alt="venue"
            width={300}
            height={300}
            className="w-full"
          />
        </div>
        <CreateFormSeat seatList={seatList} ticket={ticket} />
      </div>
    </div>
  );
};

export default CompetitionPage;
