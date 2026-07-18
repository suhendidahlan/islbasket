import React from "react";
import Image from "next/image";
import Link from "next/link";
import { nomorTanding, venue } from "@prisma/client";
import { getDataNoTandingByIdRegional } from "@/components/dashboard/competition/nomorTanding/data";
import { DeleteButtonNomorTanding } from "@/components/dashboard/competition/nomorTanding/button";
import { getDataVenueByIdRegional } from "@/components/dashboard/competition/venue/data";
import { DeleteButtonVenue } from "@/components/dashboard/competition/venue/button";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";

const CompetitionPage = async ({ params }: { params: { id: string } }) => {
  const noTanding = await getDataNoTandingByIdRegional(params.id);
  const venue = await getDataVenueByIdRegional(params.id);

  return (
    <div className="">
      <ScrollToTop />
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            NOMOR TANDING
          </div>
          <Link
            href={`/dashboard/competition/nomorTanding/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%] px-2 laptop:px-4">Poster Tiket</div>
          <div className="w-[40%] px-2">Title</div>
          <div className="flex items-center justify-between w-[30%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 laptop:mx-20">
          {noTanding.map((item: nomorTanding, no: any) => (
            <div
              className="flex justify-around even:bg-stone-100 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[20%]">
                <Image
                  src={item.posterTiket}
                  alt="venue"
                  width={200}
                  height={200}
                  className="laptop:w-[150px] rounded-xl"
                />
              </div>
              <div className="w-[40%] px-2">
                <Link href={`/dashboard/competition/babak/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="flex items-center justify-between w-[30%] px-2">
                <Link
                  href={`/dashboard/competition/nomorTanding/edit/${item.id}`}
                  className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonNomorTanding id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            VENUE
          </div>
          <Link
            href={`/dashboard/competition/venue/create/${params.id}`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[20%] px-2 laptop:px-4">Gambar</div>
          <div className="w-[20%] px-2">Title</div>
          <div className="w-[30%] px-2">Alamat</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {venue.map((item: venue, no: any) => (
            <div
              className="flex justify-around even:bg-stone-100 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[20%]">
                <Image
                  src={item.gambar1}
                  alt="venue"
                  width={200}
                  height={200}
                  className="laptop:w-[200px] rounded-xl"
                />
              </div>
              <div className="w-[20%] px-2">{item.title}</div>
              <div className="w-[30%] px-2">{item.alamat}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/competition/venue/edit/${item.id}`}
                  className="text-sm w-full hover:bg-gray-100 mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonVenue id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
