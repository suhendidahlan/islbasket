import React from "react";
import Image from "next/image";
import Link from "next/link";
import { gambar } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import { getDataRegisPoster } from "@/components/dashboard/picture/data";
import { DeleteButtonImage } from "@/components/dashboard/picture/button";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const listPemain: string = "pemain";
  const listSupporter: string = "supporter";
  const listReferee: string = "referee";
  const listVolunteer: string = "volunteer";
  const listDance: string = "dance";
  const listDokumentasi: string = "dokumentasi";
  const pemain = await getDataRegisPoster(listPemain);
  const supporter = await getDataRegisPoster(listSupporter);
  const referee = await getDataRegisPoster(listReferee);
  const volunteer = await getDataRegisPoster(listVolunteer);
  const dance = await getDataRegisPoster(listDance);
  const dokumentasi = await getDataRegisPoster(listDokumentasi);

  return (
    <div className="">
      <ScrollToTop />
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Pemain / Official
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=register&title=pemain&link=register`}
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
          {pemain.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=logo`}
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
            Supporter
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=register&title=supporter&link=register`}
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
          {supporter.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=logo`}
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
            Referee
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=register&title=referee&link=register`}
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
          {referee.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=logo`}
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
            Volunteer
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=register&title=volunteer&link=register`}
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
          {volunteer.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=logo`}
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
            Dance
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=register&title=dance&link=register`}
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
          {dance.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=logo`}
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
            Dokumentasi
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=register&title=dokumentasi&link=register`}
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
          {dokumentasi.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=logo`}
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
