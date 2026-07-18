import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import bgImage1 from "@/public/bgimage1.jpg";
import {
  getDataMatchRefByIdRef,
  getDataRefereeById,
} from "@/components/dashboard/referee/data";
import Navbar from "@/components/pageComponent/navbar/page";
import { ImageEvent } from "@/components/pageComponent/image/event";

const PemainIdPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataRefereeById(params.id);
  const prt = await getDataMatchRefByIdRef(params.id);
  if (!data) return redirect("/notFound");
  const session = await auth();
  const user = session?.user;
  const role = user ? user.role : "user";
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-5 laptop:my-10 laptop:flex laptop:justify-center">
        <div className="laptop:w-[60%]">
          <div
            style={{ backgroundImage: `url(${bgImage1.src})` }}
            className="bg-center bg-cover m-4 rounded-2xl overflow-hidden"
          >
            <div className="flex items-center p-4 laptop:p-8 bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full">
              <div className="">
                <ImageEvent
                  src={data.keyFoto}
                  alt=""
                  width={100}
                  height={100}
                  myClass="w-[120px] rounded-xl"
                />
              </div>
              <div className="ml-2">
                <div className="text-white font-bold text-[16px]/4 my-2">
                  {data.nama}
                </div>
                <div className="text-white text-[14px] italic">
                  {data.jabatan}
                </div>
              </div>
            </div>
          </div>
          <div className="mx-4">
            <div className="w-[25%]">
              <div className="font-bold">Overview</div>
              <div className="h-[4px] rounded-t-sm bg-slate-500"></div>
            </div>
          </div>
          <div className="my-4 mx-8 text-[13px] grid grid-cols-2 gap-2">
            <div className="mb-2">
              <div className="text-stone-400">Nationality</div>
              <div className="flex items-center">
                <Image src={`/indo.png`} alt="logo" width={20} height={20} />
                <p className="ml-2">Indonesia</p>
              </div>
            </div>
            <div className="mb-2">
              <div className="text-stone-400">Place of Birth</div>
              <div className="">
                <p className="">
                  {data.tempatLahir}, {data.tanggalLahir}
                </p>
              </div>
            </div>
            <div className="mb-2">
              <div className="text-stone-400">Matches Length</div>
              <div className="">
                <p className="">{prt.length} x</p>
              </div>
            </div>
          </div>
          <div className="my-2 mx-8 text-[13px]">
            <div className="text-stone-400">Email</div>
            <div className="">
              <p className="">{data.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PemainIdPage;
