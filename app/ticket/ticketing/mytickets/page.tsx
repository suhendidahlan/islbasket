"use client";
import React, { useEffect, useState } from "react";
import { rupiah } from "@/components/pageComponent/intl/intl";
import type { gambar, ticket } from "@prisma/client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCodeImage";
import Navbar from "@/components/pageComponent/navbar/page";

const TicketTransactionPage = () => {
  const searchParams = useRouter();
  const [session, setSession] = useState<any>();
  const [data, setData] = useState<ticket[]>([]);
  const [sponsorA, setSponsorA] = useState<gambar[]>([]);
  const [sponsorB, setSponsorB] = useState<gambar[]>([]);
  const [sponsorC, setSponsorC] = useState<gambar[]>([]);
  const [supportedA, setSupportedA] = useState<gambar[]>([]);
  const [supportedB, setSupportedB] = useState<gambar[]>([]);
  const [supportedC, setSupportedC] = useState<gambar[]>([]);

  const user = session?.user;
  const role: any = session?.user.role;

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setData(data.tiket);
        setSponsorA(data.sponsorA);
        setSponsorB(data.sponsorB);
        setSponsorC(data.sponsorC);
        setSupportedA(data.supportedA);
        setSupportedB(data.supportedB);
        setSupportedC(data.supportedC);
      });
  };

  useEffect(() => {
    fetching(`/api/tickets/ticketing/mytickets`);
  }, []);

  // if (!session || !session.user) searchParams.push("/");
  // if (!data) searchParams.push("/notFound");

  return (
    <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mx-4 my-8 bg-stone-200">
        <div className="text-2xl italic font-bold px-4 py-2"># My Tickets</div>
        {data.map((data: ticket) => (
          <div
            className="bg-white px-2 pt-3 pb-10 rounded-xl my-5"
            key={data.id}
          >
            <div className="w-full m-1 flex">
              <div className="w-full">
                <div className="text-sm text-slate-500 italic flex">
                  <p className="mr-1">Status : </p>
                  {data.isActive == true ? (
                    <p className="text-green-600 font-bold">Active</p>
                  ) : (
                    <p className="text-red-600 font-bold">Tidak Aktif</p>
                  )}
                </div>
                <div className="border-b pb-1">
                  <p className="text-xs text-slate-500 italic text-center">
                    Match :
                  </p>
                  <div className="flex justify-around text-sm font-bold items-center">
                    <div className="">
                      <div className="flex justify-center mb-2">
                        <Image
                          src={data.logoA}
                          alt="logo Tim A"
                          width={40}
                          height={40}
                        />
                      </div>
                      <p>{data.timA}</p>
                    </div>
                    <p className="text-xl">vs</p>
                    <div className="">
                      <div className="flex justify-center mb-2">
                        <Image
                          src={data.logoB}
                          alt="logo Tim B"
                          width={40}
                          height={40}
                        />
                      </div>
                      <p>{data.timB}</p>
                    </div>
                  </div>
                </div>
                <div className="my-1">
                  <div className="flex justify-around text-xs font-bold">
                    <p>{data.tanggal}</p>
                  </div>
                  <div className="flex justify-around text-sm font-bold">
                    <p className="">{data.waktu}</p>
                  </div>
                  <div className="flex justify-around text-xs font-bold">
                    <p className="">{data.nomorTanding}</p>
                  </div>
                  <div className="flex justify-around text-xs text-slate-500 font-bold">
                    <p>( at {data.venue} )</p>
                  </div>
                </div>
                <div className="border-y">
                  {data.isActive == true ? (
                    <div className="flex justify-center">
                      <QRCodeImage data={data.id} width={150} />
                    </div>
                  ) : (
                    <></>
                  )}
                  <div className="flex justify-center items-center text-xs">
                    <p className="text-slate-500 italic m-1">Ticket ID:</p>
                    <p className="font-bold m-1">{data.id}</p>
                  </div>
                  <div className="flex justify-around items-center">
                    <div className="flex text-sm bg-stone-100 p-2 rounded-md">
                      <p className="text-slate-500 italic m-1">Cat:</p>
                      <p className="font-bold m-1">{data.kategoriTiket}</p>
                    </div>
                    <div className="flex text-sm bg-stone-100 p-2 rounded-md">
                      <p className="text-slate-500 italic m-1">Seat:</p>
                      <p className="font-bold m-1">{data.noSeat}</p>
                    </div>
                  </div>
                </div>
                <div className="text-sm my-2">
                  <div className="flex justify-between mx-2 my-1 items-center">
                    <p className="italic text-slate-500">Nama :</p>
                    <p className="text-sm font-bold">{data.nama}</p>
                  </div>
                  <div className="flex justify-between mx-2 my-1 items-center">
                    <p className="italic text-slate-500">Email :</p>
                    <p className="text-xs">{data.email}</p>
                  </div>
                  <div className="flex justify-between mx-2 my-1 items-center">
                    <p className="italic text-slate-500">No. WA/Telp :</p>
                    <p className="text-sm">{data.noTelp}</p>
                  </div>
                </div>
                <div className="m-3 p-1">
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-slate-600">Ticket Price :</p>
                    <p className="text-xs">{rupiah.format(data.harga)}</p>
                  </div>
                  <div className="flex justify-between items-center border-b mb-1 pb-1">
                    <p className="text-xs italic text-slate-600">Disc :</p>
                    <p className="text-xs">-( {rupiah.format(data.disc)} )</p>
                  </div>
                  <div
                    className={`flex justify-between items-center ${data.pajak == 0 ? `hidden` : ``}`}
                  >
                    <p className="text-xs text-slate-600">Sub Total :</p>
                    <p className="text-xs font-bold">
                      {rupiah.format(data.harga - data.disc)}
                    </p>
                  </div>
                  <div
                    className={`flex justify-between items-center ${data.pajak == 0 ? `hidden` : ``}`}
                  >
                    <p className="text-xs text-slate-600">
                      Pajak PPN ( 11% ) :
                    </p>
                    <p className="text-xs italic text-slate-400">
                      {rupiah.format(data.pajak)}
                    </p>
                  </div>

                  <div className="flex justify-between items-center my-2">
                    <p className="text-md font-bold">Total :</p>
                    <p className="text-md font-bold">
                      {rupiah.format(data.total)}
                    </p>
                  </div>
                </div>
                <div className="">
                  <div className="mb-8">
                    <p
                      className={
                        sponsorA.length >= 1 ||
                        sponsorB.length >= 1 ||
                        sponsorC.length >= 1
                          ? `text-center text-sm mb-2`
                          : `hidden`
                      }
                    >
                      Sponsored by :
                    </p>
                    <div className="flex justify-center items-center my-2">
                      {sponsorA.map((item: gambar) => (
                        <div className="" key={item.id}>
                          <Image
                            src={item.image}
                            alt="logo"
                            width={100}
                            height={100}
                            className="w-[100px] mx-2"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-center items-center my-2">
                      {sponsorB.map((item: gambar) => (
                        <div className="" key={item.id}>
                          <Image
                            src={item.image}
                            alt="logo"
                            width={100}
                            height={100}
                            className="w-[60px] mx-2"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-center items-center my-2">
                      {sponsorC.map((item: gambar) => (
                        <div className="" key={item.id}>
                          <Image
                            src={item.image}
                            alt="logo"
                            width={100}
                            height={100}
                            className="w-[60px] mx-2"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div
                    className={
                      supportedA.length >= 1 || supportedB.length >= 1
                        ? `my-4`
                        : `hidden`
                    }
                  >
                    <p className="text-center text-sm mb-2">Supported by :</p>
                    <div className="flex justify-center items-center my-2">
                      {supportedA.map((item: gambar) => (
                        <div className="" key={item.id}>
                          <Image
                            src={item.image}
                            alt="logo"
                            width={100}
                            height={100}
                            className="w-[30px] mx-2"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-center items-center my-2">
                      {supportedB.map((item: gambar) => (
                        <div className="" key={item.id}>
                          <Image
                            src={item.image}
                            alt="logo"
                            width={100}
                            height={100}
                            className="w-[30px] mx-2"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={supportedC.length >= 1 ? `my-4` : `hidden`}>
                    <p className="text-center text-sm mb-2">Thanks to :</p>
                    <div className="flex justify-center items-center my-2">
                      {supportedC.map((item: gambar) => (
                        <div className="" key={item.id}>
                          <Image
                            src={item.image}
                            alt="logo"
                            width={100}
                            height={100}
                            className="w-[30px] mx-2"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {data.length == 0 && (
        <div className="text-center my-10 italic">
          Anda belum memiliki ticket active. Silahkan lakukan pembelian.
        </div>
      )}
    </div>
  );
};

export default TicketTransactionPage;
