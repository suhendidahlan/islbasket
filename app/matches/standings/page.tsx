"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { useRouter, useSearchParams } from "next/navigation";
import {
  babak,
  bobol,
  groupStage,
  kategoriRegional,
  klasemen,
  kompetisi,
  nomorTanding,
  pertandingan,
  poin,
  redCard,
  scorer,
  yellowCard,
} from "@prisma/client";
import bgImage1 from "@/public/bgimage1.jpg";
import { CgOptions } from "react-icons/cg";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";
import Image from "next/image";

interface Props {
  id: string;
  idNomorTanding: string;
  idGroup: string;
  idTeam: string;
  logo: string;
  tim: string;
  main: number;
  poin: number;
  gol: number;
  bobol: number;
  selisih: number;
  yellow: number;
  red: number;
  jmlKartu: number;
}

const ListTeamPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [allCom, setAllCom] = useState<kompetisi[]>([]);
  const [com, setCom] = useState<kompetisi>();
  const [allReg, setAllReg] = useState<kategoriRegional[]>([]);
  const [reg, setReg] = useState<kategoriRegional>();
  const [allTeams, setAllTeams] = useState<klasemen[]>([]);
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  const [babak, setBabak] = useState<babak[]>([]);
  const [allGroups, setAllGroups] = useState<groupStage[]>([]);
  const [allPrt, setAllPrt] = useState<pertandingan[]>([]);
  const [allPoins, setAllPoins] = useState<poin[]>([]);
  const [allGols, setAllGols] = useState<scorer[]>([]);
  const [allBobols, setAllBobols] = useState<bobol[]>([]);
  const [allYellows, setAllYellows] = useState<yellowCard[]>([]);
  const [allReds, setAllReds] = useState<redCard[]>([]);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setAllCom(data.allCom);
          setAllReg(data.allReg);
          setCom(data.firstCom);
          setReg(data.firstReg);
          setAllTeams(data.allTeamsKlas);
          setNoTan(data.noTan);
          setBabak(data.babak);
          setAllGroups(data.allGroups);
          setAllPrt(data.allPrt);
          setAllPoins(data.allPoins);
          setAllGols(data.allGols);
          setAllBobols(data.allBobols);
          setAllYellows(data.allYellows);
          setAllReds(data.allReds);
        });
    };
    fetching(`/api/competition/standings?search=${search}`);
  }, [search]);

  // matches
  const [hover, setHover] = useState(false);
  const router = useRouter();

  //filter
  const [klik, setKlik] = useState(false);
  const [klikReg, setKlikReg] = useState(false);

  const [idKom, setIdKom] = useState("");
  const [myKom, setMyKom] = useState<kompetisi>();
  const [myReg, setMyReg] = useState<kategoriRegional[]>([]);
  useEffect(() => {
    if (idKom !== "") {
      const komp = allCom.filter((dt) => dt.id === idKom)[0];
      const regs = allReg.filter((dt) => dt.idKompetisi === idKom);
      setMyKom(komp);
      setMyReg(regs);
    }
  }, [idKom]);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="my-5">
        <div className="">
          <div
            className="mt-3 h-[130px] laptop:h-[230px] bg-center bg-cover"
            style={{ backgroundImage: `url(${bgImage1.src})` }}
          >
            <div className="bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
              <div className="font-bold text-white px-4 text-xl py-12 laptop:text-[42px] laptop:pl-20">
                KLASEMEN / STANDINGS
              </div>
            </div>
          </div>
          <div className="laptop:flex laptop:justify-center">
            <div className="laptop:w-[80%] laptop:p-4">
              <div className="laptop:w-1/2 flex justify-between items-center text-xs laptop:text-[15px] laptop:mx-10 mx-8 mb-4 py-2">
                <div className="">
                  <p className="text-slate-500 mb-1">Competition :</p>
                  <p className="font-bold">{com?.title}</p>
                </div>
                <div className="">
                  <p className="text-slate-500 mb-1">Regional / Series :</p>
                  <p className="font-bold">{reg?.title}</p>
                </div>
              </div>
              <div className="">
                <div className="flex px-4 py-2 justify-around items-center mt-4 cursor-pointer">
                  <div
                    onClick={() => setKlik(!klik)}
                    className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
                  >
                    <div className="tracking-wider font-bold active:bg-blue-200">
                      Filter
                    </div>
                    <CgOptions className="" size={20} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="laptop:flex laptop:justify-center">
            <div className="laptop:w-[80%]">
              <div className="my-2 pt-2 mx-4">
                {noTan.map((data: nomorTanding, no: any) => {
                  const round = babak.filter(
                    (bk) => bk.idNomorTanding === data.id,
                  );
                  return (
                    <div className="mb-10" key={data.id}>
                      <div className="text-[16px] flex p-2 items-center justify-between border-b mb-2">
                        <p className={`${data.warna} ${data.textColor} px-10`}>
                          {data.title}
                        </p>
                      </div>
                      <div className="">
                        {round.map((rd) => {
                          const group = allGroups.filter(
                            (dt) => dt.idBabak === rd.id,
                          );
                          const tms = allTeams.filter(
                            (dt) => dt.idBabak === rd.id,
                          );
                          const myListTeam: Props[] = [];
                          const prt = allPrt.filter(
                            (dt) => dt.idBabak === rd.id,
                          );
                          const poins = allPoins.filter(
                            (dt) => dt.idBabak === rd.id,
                          );
                          const gols = allGols.filter(
                            (dt) => dt.idBabak === rd.id,
                          );
                          const bobols = allBobols.filter(
                            (dt) => dt.idBabak === rd.id,
                          );
                          const yellows = allYellows.filter(
                            (dt) => dt.idBabak === rd.id,
                          );
                          const reds = allReds.filter(
                            (dt) => dt.idBabak === rd.id,
                          );
                          tms.map((item) => {
                            const myMain = prt.filter(
                              (pt) =>
                                (pt.idTeamA === item.idTeam ||
                                  pt.idTeamB === item.idTeam) &&
                                (pt.scoreA !== "-" || pt.scoreB !== "-"),
                            );
                            const myPoin = poins.filter(
                              (pn) => pn.idTeam === item.idTeam,
                            );
                            const myGol = gols.filter(
                              (gl) => gl.idTeam === item.idTeam,
                            );
                            const myBobol = bobols.filter(
                              (bl) => bl.idTeam === item.idTeam,
                            );
                            const myYellow = yellows.filter(
                              (yl) => yl.idTeam === item.idTeam,
                            );
                            const myRed = reds.filter(
                              (rd) => rd.idTeam === item.idTeam,
                            );
                            const jmlYell = myYellow.length * 1;
                            const jmlRed = myRed.length * 2;

                            const myResult = {
                              id: item.id,
                              idNomorTanding: item.idNomorTanding,
                              idBabak: item.idBabak,
                              idGroup: item.idGroup,
                              idTeam: item.idTeam,
                              logo: item.logo,
                              tim: item.namaSekolah,
                              main: myMain.length,
                              poin: myPoin.length,
                              gol: myGol.length,
                              bobol: myBobol.length,
                              selisih: myGol.length - myBobol.length,
                              yellow: myYellow.length,
                              red: myRed.length,
                              jmlKartu: jmlYell + jmlRed,
                            };
                            myListTeam.push(myResult);
                          });
                          return (
                            <div className="" key={rd.id}>
                              <div className="bg-stone-100 text-sm mx-2 p-1 font-bold text-center">
                                {rd.title}
                              </div>
                              <div className="mb-4 mt-2 laptop:grid laptop:grid-cols-2 laptop:gap-5">
                                {group.map((item: groupStage, no: any) => {
                                  const teamList = myListTeam
                                    .filter((xt) => xt.idGroup === item.id)
                                    .sort(
                                      (a, b) =>
                                        b.poin - a.poin ||
                                        b.selisih - a.selisih ||
                                        b.gol - a.gol ||
                                        a.jmlKartu - b.jmlKartu,
                                    );
                                  return (
                                    <div className="" key={item.id}>
                                      <div className="text-sm laptop:text-[16px] font-bold mx-4">
                                        {item.title}
                                      </div>
                                      <div className="my-2">
                                        <div className="mb-4">
                                          <div className="flex justify-around mx-2 text-xs items-center px-1 py-2 rounded-t-md bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% text-white">
                                            <div className="flex justify-around items-center w-[50%] italic">
                                              <div className="">Rank</div>
                                              <div className="">Team</div>
                                            </div>
                                            <div className="flex justify-around items-center w-[50%]">
                                              <div className="">M</div>
                                              <div className="">GF</div>
                                              <div className="">GA</div>
                                              <div className="">GD</div>
                                              <div className="font-bold">
                                                Pts
                                              </div>
                                              <div className="hidden">C</div>
                                            </div>
                                          </div>
                                          {teamList.map(
                                            (item: Props, no: any) => (
                                              <div
                                                className="flex justify-around mx-2 items-center px-1 py-2 odd:bg-stone-100"
                                                key={item.id}
                                              >
                                                <div className="flex justify-around items-center w-[50%]">
                                                  <div className="w-[10%] p-1 text-xs laptop:text-[15px]">
                                                    {no + 1}
                                                  </div>
                                                  <Image
                                                    src={item.logo}
                                                    alt=""
                                                    width={100}
                                                    height={100}
                                                    className="w-[20%] laptop:w-[35px] p-1"
                                                  />
                                                  <Link
                                                    href={`/teams/${item.idTeam}`}
                                                    className="w-[70%] p-1 text-xs/3 laptop:text-[15px] laptop:font-bold tracking-wide active:bg-blue-200"
                                                  >
                                                    {item.tim}
                                                  </Link>
                                                </div>
                                                <div className="flex justify-around items-center text-xs laptop:text-[15px] w-[50%]">
                                                  <div className="">
                                                    {item.main}
                                                  </div>
                                                  <div className="">
                                                    {item.gol}
                                                  </div>
                                                  <div className="">
                                                    {item.bobol}
                                                  </div>
                                                  <div className="">
                                                    {item.gol - item.bobol}
                                                  </div>
                                                  <div className="font-bold">
                                                    {item.poin}
                                                  </div>
                                                  <div className="hidden">
                                                    {item.yellow}
                                                  </div>
                                                </div>
                                              </div>
                                            ),
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          klik ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 fixed top-0 ease-out z-40 text-[18px] laptop:pt-10`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic font-bold">Filter & Sort</div>
            <div
              className="active:bg-blue-200 cursor-pointer"
              onClick={() => {
                setKlik(false);
                setIdKom("");
              }}
            >
              <TfiClose size={25} opacity={50} />
            </div>
          </div>
          <div className="my-14">
            {allCom.map((item) => {
              return (
                <div
                  className={`flex justify-between items-center my-4 cursor-pointer ${item.id === idKom ? `bg-stone-100 font-bold text-2xl` : ``}`}
                  onClick={() => {
                    setIdKom(item.id);
                    setKlikReg(true);
                  }}
                  key={item.id}
                >
                  <div className="active:bg-blue-200">{item.title}</div>
                  <FiArrowRight className="opacity-50 active:bg-blue-200" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div
        className={`${
          klikReg ? `` : `-translate-x-full`
        } bg-stone-500/70 h-screen w-full duration-200 fixed top-0 ease-out z-40 text-[18px] laptop:pt-10`}
      >
        <div className="bg-white w-[80%] mt-20 px-8 py-4 h-screen">
          <div className="flex justify-between items-center py-4 border-b">
            <div className="text-[15px] italic">{myKom?.title}</div>
            <div
              className="active:bg-blue-200 cursor-pointer"
              onClick={() => {
                setKlikReg(false);
                setKlik(true);
              }}
            >
              <TfiArrowLeft size={25} opacity={50} />
            </div>
          </div>
          <div className="my-14">
            {myReg.map((item) => {
              return (
                <div
                  className="flex justify-between items-center my-4"
                  onClick={() => {
                    setKlik(false);
                    setKlikReg(false);
                    setIdKom("");
                  }}
                  key={item.id}
                >
                  <div className="active:bg-blue-200">
                    <Link href={`/matches/standings?search=${item.id}`}>
                      {item.title}
                    </Link>
                  </div>
                  <FiArrowRight className="opacity-50 active:bg-blue-200" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
