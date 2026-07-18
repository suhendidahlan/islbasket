import React from "react";
import Link from "next/link";
import Navbar from "@/components/pageComponent/navbar/page";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { getDataPemainById } from "@/components/dashboard/pemain/data";
import {
  getDataFoulsByIdPemain,
  getDataRedCardByIdPemain,
  getDataScorerByIdPemain,
  getDataYellowCardByIdPemain,
} from "@/components/dashboard/matches/result/data";
import bgImage1 from "@/public/bgimage1.jpg";
import { ImageEvent } from "@/components/pageComponent/image/event";

const PemainIdPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataPemainById(params.id);
  if (!data) return redirect("/notFound");
  const session = await auth();
  const user = session?.user;
  const role = user ? user.role : "user";
  const gol = await getDataScorerByIdPemain(params.id);
  const golJml = gol.length;
  const foul = await getDataFoulsByIdPemain(params.id);
  const foulJml = foul.length;
  const yc = await getDataYellowCardByIdPemain(params.id);
  const ycJml = yc.length;
  const rc = await getDataRedCardByIdPemain(params.id);
  const rcJml = rc.length;
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-5 laptop:my-10 laptop:flex laptop:justify-center">
        <div className="laptop:w-[60%]">
          <div
            className="bg-center bg-cover m-4 rounded-2xl overflow-hidden"
            style={{ backgroundImage: `url(${bgImage1.src})` }}
          >
            <div className="flex items-center p-4 laptop:p-8 bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full">
              <div className="">
                {/* <Image
                  src={data.foto}
                  alt=""
                  width={100}
                  height={100}
                  className="w-[120px] rounded-xl"
                /> */}
                <ImageEvent
                  src={data.keyFoto}
                  alt=""
                  width={100}
                  height={100}
                  myClass="w-[120px] rounded-xl"
                />
              </div>
              <div className="ml-2">
                <div className="text-white text-[20px] font-bold">
                  {data.noPunggung}
                </div>
                <div className="text-white font-bold text-[16px]/4 my-2">
                  {data.nama}
                </div>
                <div className="text-white text-[14px] italic">
                  {data.posMain}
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
              <div className="text-stone-400">Team</div>
              <div className="">
                <p className="">{data.timSekolah}</p>
              </div>
            </div>
            <div className="mb-2">
              <div className="text-stone-400">Place of Birth</div>
              <div className="">
                <p className="">{data.tempatLahir}</p>
              </div>
            </div>
            <div className="mb-2">
              <div className="text-stone-400">Date of Birth</div>
              <div className="">
                <p className="">{data.tanggalLahir}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-around items-center my-2 mx-4 bg-stone-100 py-2">
            <div className="mb-1 text-center">
              <p className="text-slate-500 text-xs">Goals :</p>
              <p className="font-bold text-2xl">{golJml}</p>
            </div>
            <div className="text-xs mb-1 text-center">
              <p className="text-slate-500">Fouls :</p>
              <p className="font-bold">{foulJml}</p>
            </div>
            <div className="text-xs mb-1 text-center">
              <p className="text-slate-500">Yellow Card :</p>
              <p className="font-bold bg-yellow-300">{ycJml}</p>
            </div>
            <div className="text-xs mb-1 text-center">
              <p className="text-slate-500">Red Card :</p>
              <p className="font-bold bg-red-600 text-white">{rcJml}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PemainIdPage;
