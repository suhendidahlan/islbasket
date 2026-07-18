import React from "react";
import { getDataSeatByIdKategoriTiket } from "@/components/dashboard/ticket/seat/data";
import CreateForm from "@/components/dashboard/ticket/seat/createForm";
import { notFound } from "next/navigation";
import { getDataKategoriTiketById } from "@/components/dashboard/ticket/kategori/data";
import ListSeat from "@/components/dashboard/ticket/seat/listSeat";

export const dynamic = "force-dynamic";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const tiket = await getDataKategoriTiketById(params.id);
  const seat = await getDataSeatByIdKategoriTiket(params.id);
  if (!seat) return notFound;

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">Set Kursi</div>
        </div>
        <div className="">
          <CreateForm data={tiket} />
        </div>
        <ListSeat seat={seat} />
      </div>
    </div>
  );
};

export default CompetitionPage;
