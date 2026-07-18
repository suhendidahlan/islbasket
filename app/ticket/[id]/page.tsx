"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CreateForm from "@/components/ticket/id/createForm";
import {
  kategoriTiket,
  ketentuanTiket,
  nomorTanding,
  pertandingan,
} from "@prisma/client";
import Navbar from "@/components/pageComponent/navbar/page";

const CompetitionPage = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;

  const [item, setItem] = useState<pertandingan>();
  const [competition, setCompetition] = useState("");
  const [regional, setRegional] = useState("");
  const [noTanding, setNoTanding] = useState<nomorTanding>();
  const [ketentuanTiket, setKetentuanTiket] = useState<ketentuanTiket[]>([]);
  const [ticketCat, setTicketCat] = useState<kategoriTiket[]>([]);
  const [venueTiket, setVenueTiket] = useState("");

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setItem(data.item);
        setCompetition(data.competition);
        setRegional(data.regional);
        setNoTanding(data.noTanding);
        setKetentuanTiket(data.ketentuanTiket);
        setTicketCat(data.ticketCat);
        setVenueTiket(data.venue);
      });
  };

  useEffect(() => {
    fetching(`/api/tickets/id?id=${params.id}`);
  }, []);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="laptop:w-[75%] laptop:mx-4">
        <div className="mt-4">
          <div className="w-full">
            <Image
              src={noTanding?.posterTiket || "/kosong.png"}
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
              <p className="font-bold text-2xl">{competition}</p>
              <p className="text-[16px]">{regional}</p>
              <p
                className={`w-1/3 my-2 rounded-md text-center font-bold p-1 ${
                  noTanding
                    ? noTanding.warna + " " + noTanding.textColor
                    : `bg-stone-100`
                }`}
              >
                {item?.nomorTanding}
              </p>
            </div>
            <div className="bg-stone-100 flex justify-center items-center text-center my-2 border-y border-stone-400 py-3">
              <div className="font-bold">{item?.timA}</div>
              <div className="mx-2">vs</div>
              <div className="font-bold">{item?.timA}</div>
            </div>
            <div className="flex">
              <div className="flex justify-center w-[35%] p-1 items-center">
                <Image
                  src={item?.logoA || `/kosong.png`}
                  alt="gambar"
                  width={100}
                  height={100}
                  className="w-[40px] mx-1"
                />
                <Image
                  src={item?.logoB || `/kosong.png`}
                  alt="gambar"
                  width={100}
                  height={100}
                  className="w-[40px] mx-1"
                />
              </div>
              <div className="w-[65%] p-2 text-sm">
                <p className="">{item?.tanggal}</p>
                <p className="">{item?.pukul}</p>
                <p className="italic">{item?.babak}</p>
                <p className="">{item?.venue}</p>
              </div>
            </div>
          </div>
          <div className="">
            {ticketCat.length > 0 ? (
              <CreateForm
                data={ticketCat}
                idUser={session?.user.id}
                idPertandingan={item?.id}
              />
            ) : (
              <div className="text-center my-8 text-red-500 italic">
                Ticket Tidak Tersedia
              </div>
            )}
          </div>
          {/* <div className="mx-4 mb-4">
            <div className="text-[14px]">
              <p className="font-bold">Note :</p>
              <p className="text-justify">
                Untuk melakukan pemblian ticket, anda harus memiliki akun ISL
                ID. Silahkan login akun jika sudah punya atau lakukan registrasi
                akun jika belum memikinya.
              </p>
            </div>
            <div className="mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2">
              <Link href={`/login`} className="tracking-[4px]">
                LOGIN / REGISTER
              </Link>
            </div>
          </div> */}
        </div>
        {ticketCat.length > 0 ? (
          <div className="my-10">
            <div className="text-center bg-stone-100 text-xl p-3 tracking-[1px]">
              VENUE
            </div>
            <div className="">
              <Link href={venueTiket || "kosong.png"}>
                <Image
                  src={venueTiket || "kosong.png"}
                  alt="gambar"
                  width={300}
                  height={300}
                  className="w-full mx-1"
                />
              </Link>
            </div>
          </div>
        ) : (
          <></>
        )}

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
