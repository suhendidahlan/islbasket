import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getDataPertandinganById } from "@/components/dashboard/matches/game/data";
import { auth } from "@/auth";
import { notFound } from "next/navigation";
import {
  getDataKategoriTiketByIdPertandingan,
  getDataKategoriTiketByIdPertandinganFirst,
} from "@/components/dashboard/ticket/kategori/data";
import CreateForm from "@/components/ticket/id/createForm";
import NavbarTiket from "@/components/ticket/navbar/navbarTiket";
import { getDataKompetisiById } from "@/components/dashboard/competition/data";
import { getDataRegionalById } from "@/components/dashboard/competition/regional/data";
import { getDataKetentuanUmum } from "@/components/dashboard/ticket/ketentuan/data";
import { ketentuanTiket } from "@prisma/client";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";
import { getDataVenueTiketById } from "@/components/dashboard/ticket/venue/data";
import CreateFormNonUser from "@/components/ticket/id/createFormNonUser";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const item = await getDataPertandinganById(params.id);
  if (!item) return notFound;
  const competition = await getDataKompetisiById(item.idKompetisi);
  const regional = await getDataRegionalById(item.idRegional);
  const noTanding = await getDataNoTandingById(item.idNomorTanding);
  const session = await auth();
  const role: any = session?.user.role;
  const ticketCat = await getDataKategoriTiketByIdPertandingan(item.id);
  const ketentuanTiket = await getDataKetentuanUmum();
  const katFirst = await getDataKategoriTiketByIdPertandinganFirst(params.id);
  if (!katFirst) return null;
  const venueTiket = await getDataVenueTiketById(katFirst?.idVenueTiket);

  return (
    <div className="">
      <NavbarTiket data={session} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="">
        <div className="mt-4">
          <div className="w-full">
            <Image
              src={noTanding ? noTanding.posterTiket : "/SBC.2025-164.jpg"}
              alt="gambar"
              width={300}
              height={300}
              className="w-full"
            />
          </div>
        </div>
        <div className="">
          <div className="">
            <div className="m-4">
              <p className="font-bold">{competition?.title} TICKET</p>
              <p className="text-[13px]">Regional : {regional?.title}</p>
              <p
                className={`w-1/2 text-[13px] font-bold p-1 ${
                  noTanding
                    ? noTanding.warna + " " + noTanding.textColor
                    : `bg-stone-100`
                }`}
              >
                {item.nomorTanding}
              </p>
            </div>
            <div className="flex">
              <div className="flex justify-center w-[35%] p-1 items-center border-r">
                <Image
                  src={item.logoA}
                  alt="gambar"
                  width={100}
                  height={100}
                  className="w-[40px] mx-1"
                />
                <Image
                  src={item.logoB}
                  alt="gambar"
                  width={100}
                  height={100}
                  className="w-[40px] mx-1"
                />
              </div>
              <div className="w-[65%] p-2">
                <p className="font-bold text-[15px]/4 mb-2">
                  {item.timA} VS {item.timB}
                </p>
                <p className="text-xs">{item.tanggal}</p>
                <p className="text-xs">{item.pukul}</p>
                <p className="text-xs">{item.venue}</p>
              </div>
            </div>
          </div>
          <div className="">
            <CreateFormNonUser data={ticketCat} />
          </div>
        </div>
        <div className="">
          <div className="text-center text-sm">Venue</div>
          <div className="">
            <Link href={venueTiket ? venueTiket.gambar : "/SBC.2025-164.jpg"}>
              <Image
                src={venueTiket ? venueTiket.gambar : "/SBC.2025-164.jpg"}
                alt="gambar"
                width={300}
                height={300}
                className="w-full mx-1"
              />
            </Link>
          </div>
        </div>
        <div className="m-2">
          {ketentuanTiket.map((item: ketentuanTiket) => (
            <div className="" key={item.id}>
              <div className="font-bold p-2 text-md bg-stone-100">
                {item.title}
              </div>
              <div className="m-2 text-[13px] text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
