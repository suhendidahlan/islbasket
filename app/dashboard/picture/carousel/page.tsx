import React from "react";
import Image from "next/image";
import Link from "next/link";
import { gambar } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import { getDataCarousel } from "@/components/dashboard/picture/data";
import { DeleteButtonImage } from "@/components/dashboard/picture/button";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const listA: string = "sponsorA";
  const listB: string = "sponsorB";
  const listHome: string = "posterHome";
  const listSupporter: string = "posterSupporter";
  const sponsorListA = await getDataCarousel(listA);
  const sponsorListB = await getDataCarousel(listB);
  const posterHome = await getDataCarousel(listHome);
  const posterSupporter = await getDataCarousel(listSupporter);

  return (
    <div className="">
      <ScrollToTop />
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Sponsor List A
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=carousel&title=sponsorA&link=carousel`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[50%] px-2 laptop:px-4">Image</div>
          <div className="flex items-center justify-between w-[40%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 laptop:mx-20">
          {sponsorListA.map((item: gambar, no: any) => (
            <div
              className="flex even:bg-stone-100 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[50%]">
                <Image
                  src={item.image}
                  alt="venue"
                  width={75}
                  height={75}
                  className="laptop:w-[75px] rounded-xl"
                />
              </div>
              <div className="flex items-center justify-between w-[40%] px-2">
                <Link
                  href={`/dashboard/picture/edit?id=${item.id}&link=carousel`}
                  className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonImage id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Sponsor List B
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=carousel&title=sponsorB&link=carousel`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[50%] px-2 laptop:px-4">Image</div>
          <div className="flex items-center justify-between w-[40%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 laptop:mx-20">
          {sponsorListB.map((item: gambar, no: any) => (
            <div
              className="flex even:bg-stone-100 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[50%]">
                <Image
                  src={item.image}
                  alt="venue"
                  width={75}
                  height={75}
                  className="laptop:w-[75px] rounded-xl"
                />
              </div>
              <div className="flex items-center justify-between w-[40%] px-2">
                <Link
                  href={`/dashboard/picture/edit?id=${item.id}&link=carousel`}
                  className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonImage id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Poster Home
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=carousel&title=posterHome&link=carousel`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[50%] px-2 laptop:px-4">Image</div>
          <div className="flex items-center justify-between w-[40%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 laptop:mx-20">
          {posterHome.map((item: gambar, no: any) => (
            <div
              className="flex even:bg-stone-100 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[50%]">
                <Image
                  src={item.image}
                  alt="venue"
                  width={75}
                  height={75}
                  className="laptop:w-[75px] rounded-xl"
                />
              </div>
              <div className="flex items-center justify-between w-[40%] px-2">
                <Link
                  href={`/dashboard/picture/edit?id=${item.id}&link=carousel`}
                  className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonImage id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Poster Supporter
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=carousel&title=posterSupporter&link=carousel`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex bg-stone-100 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[50%] px-2 laptop:px-4">Image</div>
          <div className="flex items-center justify-between w-[40%] px-2">
            Action
          </div>
        </div>
        <div className="my-4 laptop:mx-20">
          {posterSupporter.map((item: gambar, no: any) => (
            <div
              className="flex even:bg-stone-100 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[50%]">
                <Image
                  src={item.image}
                  alt="venue"
                  width={75}
                  height={75}
                  className="laptop:w-[75px] rounded-xl"
                />
              </div>
              <div className="flex items-center justify-between w-[40%] px-2">
                <Link
                  href={`/dashboard/picture/edit?id=${item.id}&link=carousel`}
                  className="text-sm w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonImage id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionPage;
