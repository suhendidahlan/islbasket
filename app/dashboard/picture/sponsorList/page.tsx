import React from "react";
import Image from "next/image";
import Link from "next/link";
import { gambar } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { BiEditAlt } from "react-icons/bi";
import { getDataLogoSponsor } from "@/components/dashboard/picture/data";
import { DeleteButtonImage } from "@/components/dashboard/picture/button";

export const dynamic = "force-dynamic";

const CompetitionPage = async () => {
  const listTitle: string = "title";
  const listA: string = "sponsorA";
  const listB: string = "sponsorB";
  const listC: string = "sponsorC";
  const listSupA: string = "supportedA";
  const listSupB: string = "supportedB";
  const listSupC: string = "supportedC";
  const title = await getDataLogoSponsor(listTitle);
  const sponsorA = await getDataLogoSponsor(listA);
  const sponsorB = await getDataLogoSponsor(listB);
  const sponsorC = await getDataLogoSponsor(listC);
  const supportedA = await getDataLogoSponsor(listSupA);
  const supportedB = await getDataLogoSponsor(listSupB);
  const supportedC = await getDataLogoSponsor(listSupC);

  return (
    <div className="">
      <ScrollToTop />
      <div className="laptop:mb-10">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            Title
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=sponsor&title=title&link=sponsorList`}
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
          {title.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=sponsorList`}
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
            Sponsor - A
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=sponsor&title=sponsorA&link=sponsorList`}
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
          {sponsorA.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=sponsorList`}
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
            Sponsor - B
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=sponsor&title=sponsorB&link=sponsorList`}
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
          {sponsorB.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=sponsorList`}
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
            Sponsor - C
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=sponsor&title=sponsorC&link=sponsorList`}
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
          {sponsorC.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=sponsorList`}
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
            Supported - A
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=sponsor&title=supportedA&link=sponsorList`}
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
          {supportedA.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=sponsorList`}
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
            Supported - B
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=sponsor&title=supportedB&link=sponsorList`}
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
          {supportedB.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=sponsorList`}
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
            Supported - C
          </div>
          <Link
            href={`/dashboard/picture/create?kategori=sponsor&title=supportedC&link=sponsorList`}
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
          {supportedC.map((item: gambar, no: any) => (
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
                  href={`/dashboard/picture/edit?id=${item.id}&link=sponsorList`}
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
