import React from "react";
import Image from "next/image";
import Link from "next/link";
import { DeleteButtonKategoriTiket } from "@/components/dashboard/ticket/kategori/button";
import { getDataKategoriTiketByIdPertandingan } from "@/components/dashboard/ticket/kategori/data";
import { kategoriTiket } from "@prisma/client";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { FiEdit3 } from "react-icons/fi";
import JumlahSeat from "@/components/dashboard/ticket/kategori/jmlSeat";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const tiket = await getDataKategoriTiketByIdPertandingan(params.id);

  return (
    <div className="">
      <div className="mt-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">Admin Ticketing</div>
          <Link
            href={`/dashboard/ticket/kategori/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="">
          {tiket.map((item: kategoriTiket, no: any) => {
            return (
              <div
                className="flex justify-around items-center m-2 p-2"
                key={item.id}
              >
                <div className="w-[80%] flex text-sm">
                  <div className="p-1">{no + 1}</div>
                  <div className="p-1 w-full">
                    <div className="font-bold">
                      {item.seatCat === "seat" ? (
                        <Link href={`/dashboard/ticket/seat/${item.id}`}>
                          {item.title}
                        </Link>
                      ) : (
                        <Link
                          href={`/dashboard/ticket/seat/nonSeat/${item.id}`}
                        >
                          {item.title}
                        </Link>
                      )}
                    </div>
                    <div className="flex justify-between text-xs">
                      <JumlahSeat kategori={item} />
                      <div className="">Price: {rupiah.format(item.harga)}</div>
                    </div>
                  </div>
                </div>
                <div className="w-[10%] flex justify-center items-center">
                  <Link href={`/dashboard/ticket/kategori/edit/${item.id}`}>
                    <FiEdit3 className="opacity-50" />
                  </Link>
                </div>
                <div className="w-[10%] flex justify-center items-center">
                  <DeleteButtonKategoriTiket id={item.id} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
