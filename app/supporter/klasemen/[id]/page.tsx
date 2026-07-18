"use client";
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { nilaiSup } from "@prisma/client";
import NavbarSupporter from "@/components/supporter/navbar/navSupporter";

const ResultSupportive = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const [data, setData] = useState<nilaiSup>();
  const user = session?.user;
  const role: any = session?.user.role;
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setData(data.team);
      });
  };

  useEffect(() => {
    fetching(`/api/supporter/team/id?search=${params.id}`);
  }, []);
  return (
    <div className="">
      <NavbarSupporter data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="laptop:flex laptop:justify-center">
        <div className="mx-4 my-10 laptop:w-[70%]">
          <div className="flex justify-between m-4 p-2">
            <div className="text-center font-bold">Team Result</div>
          </div>
          <div className="flex bg-slate-100 text-sm m-4 items-center p-2 rounded-xl">
            <div className="w-[75%]">
              <div className="mb-1">
                <div className="text-slate-500 font-bold text-xs"># Team</div>
                <div className="text-black font-bold tracking-wide">
                  {data?.namaTim}
                </div>
              </div>
              <div className="mb-2">
                <div className="text-slate-400 font-bold text-xs italic">
                  ( {data?.sekolah} )
                </div>
              </div>
            </div>
            <div className="">
              <div className="">
                <Image
                  src={data?.logo || "/user.jpg"}
                  alt=""
                  width={70}
                  height={70}
                />
              </div>
            </div>
          </div>
          <div className="">
            <div className="">
              <div className="text-sm">
                <div className="font-bold p-2 bg-slate-100">Chant / Song</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">1.</p>
                  <p className="p-1 w-[40%] m-1">Musikalitas</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.musikalitasP}</p>
                    <p className="p-1">{data?.musikalitas.toFixed(2)}</p>
                    <p className="p-1">{data?.musikalitasN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">2.</p>
                  <p className="p-1 w-[40%] m-1">Lirik / Bahasa</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.lirikP}</p>
                    <p className="p-1">{data?.lirik.toFixed(2)}</p>
                    <p className="p-1">{data?.lirikN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">3.</p>
                  <p className="p-1 w-[40%] m-1">Originalitas</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.originalitasP}</p>
                    <p className="p-1">{data?.originalitas.toFixed(2)}</p>
                    <p className="p-1">{data?.originalitasN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">4.</p>
                  <p className="p-1 w-[40%] m-1">Kuantitas</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.jumlahP}</p>
                    <p className="p-1">{data?.jumlah.toFixed(2)}</p>
                    <p className="p-1">{data?.jumlahN}</p>
                  </div>
                </div>
                <div className="font-bold p-2 bg-slate-100">Choreo</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">5.</p>
                  <p className="p-1 w-[40%] m-1">Artistik</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.artistikP}</p>
                    <p className="p-1">{data?.artistik.toFixed(2)}</p>
                    <p className="p-1">{data?.artistikN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">6.</p>
                  <p className="p-1 w-[40%] m-1">Keragaman</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.keragamanP}</p>
                    <p className="p-1">{data?.keragaman.toFixed(2)}</p>
                    <p className="p-1">{data?.keragamanN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">7.</p>
                  <p className="p-1 w-[40%] m-1">Maskot</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.maskotP}</p>
                    <p className="p-1">{data?.maskot.toFixed(2)}</p>
                    <p className="p-1">{data?.maskotN}</p>
                  </div>
                </div>
                <div className="font-bold p-2 bg-slate-100">Kekompakan</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">8.</p>
                  <p className="p-1 w-[40%] m-1">Bernyanyi</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.bernyanyiP}</p>
                    <p className="p-1">{data?.bernyanyi.toFixed(2)}</p>
                    <p className="p-1">{data?.bernyanyiN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">9.</p>
                  <p className="p-1 w-[40%] m-1">Tabuhan Drumb</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.tabuhanP}</p>
                    <p className="p-1">{data?.tabuhan.toFixed(2)}</p>
                    <p className="p-1">{data?.tabuhanN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">10.</p>
                  <p className="p-1 w-[40%] m-1">Tepukan Tangan</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.tepukanP}</p>
                    <p className="p-1">{data?.tepukan.toFixed(2)}</p>
                    <p className="p-1">{data?.tepukanN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">11.</p>
                  <p className="p-1 w-[40%] m-1">Aksi Koreo</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.aksiKoreoP}</p>
                    <p className="p-1">{data?.aksiKoreo.toFixed(2)}</p>
                    <p className="p-1">{data?.aksiKoreoN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">12.</p>
                  <p className="p-1 w-[40%] m-1">Dress Code</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.dressCodeP}</p>
                    <p className="p-1">{data?.dressCode.toFixed(2)}</p>
                    <p className="p-1">{data?.dressCodeN}</p>
                  </div>
                </div>
                <div className="font-bold p-2 bg-slate-100">Kerapihan</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">13.</p>
                  <p className="p-1 w-[40%] m-1">Barisan Tribun</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.barisanP}</p>
                    <p className="p-1">{data?.barisan.toFixed(2)}</p>
                    <p className="p-1">{data?.barisanN}</p>
                  </div>
                </div>
                <div className="font-bold p-2 bg-slate-100">Kehadiran</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">14.</p>
                  <p className="p-1 w-[40%] m-1">Kuantiti Hadir</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.kehadiranP}</p>
                    <p className="p-1">{data?.kehadiran.toFixed(2)}</p>
                    <p className="p-1">{data?.kehadiranN}</p>
                  </div>
                </div>
                <div className="font-bold p-2 bg-slate-100">Respect</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">15.</p>
                  <p className="p-1 w-[40%] m-1">Panitia</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.panitiaP}</p>
                    <p className="p-1">{data?.panitia.toFixed(2)}</p>
                    <p className="p-1">{data?.panitiaN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">16.</p>
                  <p className="p-1 w-[40%] m-1">Suporter Lawan</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.suporterLawanP}</p>
                    <p className="p-1">{data?.suporterLawan.toFixed(2)}</p>
                    <p className="p-1">{data?.suporterLawanN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">17.</p>
                  <p className="p-1 w-[40%] m-1">7 M Action</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.actionP}</p>
                    <p className="p-1">{data?.action.toFixed(2)}</p>
                    <p className="p-1">{data?.actionN}</p>
                  </div>
                </div>
                <div className="font-bold p-2 bg-slate-100">Keamanan</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">18.</p>
                  <p className="p-1 w-[40%] m-1">Luar Arena</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.luarP}</p>
                    <p className="p-1">{data?.luar.toFixed(2)}</p>
                    <p className="p-1">{data?.luarN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">19.</p>
                  <p className="p-1 w-[40%] m-1">Dalam Arena</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.dalamP}</p>
                    <p className="p-1">{data?.dalam.toFixed(2)}</p>
                    <p className="p-1">{data?.dalamN}</p>
                  </div>
                </div>
                <div className="font-bold p-2 bg-slate-100">Konsistensi</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">20.</p>
                  <p className="p-1 w-[40%] m-1">TA Performance</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.konsistensiP}</p>
                    <p className="p-1">{data?.konsistensi.toFixed(2)}</p>
                    <p className="p-1">{data?.konsistensiN}</p>
                  </div>
                </div>
                <div className="font-bold p-2 bg-slate-100">Vote</div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">21.</p>
                  <p className="p-1 w-[40%] m-1">Koordinator Vote</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.kVoteP}</p>
                    <p className="p-1">{data?.kVote.toFixed(2)}</p>
                    <p className="p-1">{data?.kVoteN}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <p className="p-1 w-[10%] m-1">22.</p>
                  <p className="p-1 w-[40%] m-1">Public Vote</p>
                  <div className="flex w-[50%] justify-around m-1">
                    <p className="p-1">{data?.pVoteP}</p>
                    <p className="p-1">{data?.pVote.toFixed(2)}</p>
                    <p className="p-1">{data?.pVoteN}</p>
                  </div>
                </div>
                <div className="text-center my-6">
                  <p className="mb-2">Total Nilai :</p>
                  <p className="text-2xl font-bold p-2 rounded-md bg-slate-100">
                    {data?.total.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="my-8">
                <div className="text-center text-sm font-bold border-b">
                  Perform 7M Action
                </div>
                <div className="grid grid-cols-1 mx-6 laptop:grid-cols-2 laptop:gap-5">
                  <div className="">
                    <iframe
                      className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                      width="560"
                      height="290"
                      src={data?.performYt || ""}
                      title="YouTube video player"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              </div>
              <div className="my-8">
                <div className="text-center text-sm font-bold border-b">
                  Chants Pilihan
                </div>
                <div className="text-sm p-2">
                  <p
                    dangerouslySetInnerHTML={{ __html: data?.chants || "" }}
                  ></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultSupportive;
