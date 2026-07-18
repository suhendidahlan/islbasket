"use client";
import ViewYoutube from "@/components/pageComponent/youtube/homeFooter";
import CrossFadeImage from "@/components/pageComponent/carousel/carouselPage";
import Image from "next/image";
import Link from "next/link";
import SponsorFooterList from "@/components/homepage/sponsorFooter";
import FollowUsHome from "@/components/pageComponent/followus/homePage";
import {
  artikel,
  babakSup,
  gambar,
  kompetisi,
  nilaiSup,
  produkSmt,
  team,
  youtube,
} from "@prisma/client";
import HomeTV from "@/components/pageComponent/youtube/homeTV";
import ProdukListSmt from "@/components/pageComponent/produkSmt/produkSmt";
import { useEffect, useState } from "react";
import NavbarSupporter from "@/components/supporter/navbar/navSupporter";
import { ArrowRight } from "lucide-react";

interface Props {
  id: number;
  idTeam: string;
  logo: string;
  namaTim: string;
  jmlVote: number;
}

export default function Home() {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [logo, setLogo] = useState<team[]>([]);
  const [poster, setPoster] = useState<gambar[]>([]);
  const [logoSponsorA, setLogoSponsorA] = useState<gambar[]>([]);
  const [youtubeHome, setYoutubeHome] = useState<youtube[]>([]);
  const [youtubeList, setYoutubeList] = useState<youtube[]>([]);
  const [produkSmt, setProdukSmt] = useState<produkSmt[]>([]);
  const [followUs, setFollowUs] = useState<gambar[]>([]);
  const [klasemen, setKlasemen] = useState<nilaiSup[]>([]);
  const [voting, setVoting] = useState<babakSup[]>([]);
  const [klasVotes, setKlasVotes] = useState<Props[]>([]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setLogo(data.logo);
        setPoster(data.poster);
        setLogoSponsorA(data.logoSponsorA);
        setYoutubeHome(data.youtubeHome);
        setYoutubeList(data.youtubeList);
        setProdukSmt(data.produkSmt);
        setFollowUs(data.followUs);
        setKlasemen(data.logo);
        setVoting(data.voting);
        setKlasVotes(data.klasVote);
      });
  };

  useEffect(() => {
    fetching(`/api/supporter`);
  }, []);

  //
  const [standings, setStandings] = useState<nilaiSup[]>([]);
  const [idBabak, setIdBabak] = useState("");
  useEffect(() => {
    if (klasemen.length > 0) {
      const std = klasemen.sort((a, b) => b.total - a.total).slice(0, 5);
      setStandings(std);
      const tm = klasemen[0];
      setIdBabak(tm.idBabak);
    }
  }, [klasemen]);

  const [standingsVotes, setStandingsVotes] = useState<Props[]>([]);
  useEffect(() => {
    if (klasVotes.length > 0) {
      const stdV = klasVotes.sort((a, b) => b.jmlVote - a.jmlVote).slice(0, 5);
      setStandingsVotes(stdV);
    }
  }, [klasVotes]);

  return (
    <div className="">
      <NavbarSupporter data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>

      <div className="mt-4">
        <div className="container flex overflow-x-scroll min-w-full bg-stone-100 p-4">
          {logo.map((item: team) => (
            <div className="mx-1 min-w-[80px]" key={item.id}>
              <Link href={`/supporter/teams/${item.id}`}>
                <Image
                  src={item.logo}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[80px] p-2 bg-white rounded-lg"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {poster.length == 0 ? (
        <></>
      ) : (
        <div className="">
          <CrossFadeImage gambar={poster} />
          <div className="h-[260px]"></div>
        </div>
      )}
      <br />

      <div className="p-3 bg-stone-100">
        {voting.map((item) => (
          <div className={``} key={item.id}>
            <div className="flex justify-center my-5 active:bg-blue-200">
              <Link href={`/supporter/vote/public?search=${item.id}`}>
                <Image
                  src={item.poster}
                  alt=""
                  width={300}
                  height={300}
                  className={`w-[330px] rounded-md grayscale-[90%] shadow-md`}
                />
              </Link>
            </div>
            <div className="flex justify-center">
              <Link href={`/supporter/vote/public?search=${item.id}`}>
                <button className="font-bold active:bg-blue-200 shadow-md bg-white py-1 px-10 text-slate-700 border-[1px] border-slate-400 rounded-md">
                  Vote
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="m-2 p-4">
        <div className="font-bold my-4 text-xl">Supporter Champion Tables</div>
        {standings.map((item: nilaiSup, no: any) => (
          <div
            className="even:bg-stone-100 flex mx-2 text-xs text-slate-700 font-bold items-center p-1 w-full"
            key={item.id}
          >
            <div className="w-[10%]">{no + 1}.</div>
            <div className="w-[10%]">
              <Link href={`/supporter/klasemen/${item.id}`}>
                <Image
                  src={item.logo}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[25px] h-full"
                />
              </Link>
            </div>
            <div className="w-[65%]">
              <Link
                href={`/supporter/klasemen/${item.id}`}
                className="mx-4 border-b py-2"
              >
                {item.namaTim}
              </Link>
            </div>
            <div className="w-[15%]">
              <Link href={`/supporter/klasemen/${item.id}`} className="py-2">
                {item.total.toFixed(2)}
              </Link>
            </div>
          </div>
        ))}
        <div className="text-center my-3 underline">
          <Link href={`/supporter/klasemen?search=${idBabak}`}>See All</Link>
        </div>
      </div>
      <div className="m-2 p-4">
        <div className="font-bold my-4 text-xl">
          Most Fav. Supporter by Votes
        </div>
        {standingsVotes.map((item: Props, no: any) => (
          <div
            className="even:bg-stone-100 flex mx-2 text-xs text-slate-700 font-bold items-center p-1 w-full"
            key={item.id}
          >
            <div className="w-[10%]">{no + 1}.</div>
            <div className="w-[10%]">
              <Link href={`/supporter/klasemen/${item.id}`}>
                <Image
                  src={item.logo}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[25px] h-full"
                />
              </Link>
            </div>
            <div className="w-[65%]">
              <Link
                href={`/supporter/klasemen/${item.id}`}
                className="mx-4 border-b py-2"
              >
                {item.namaTim}
              </Link>
            </div>
            <div className="w-[15%]">
              <Link href={`/supporter/klasemen/${item.id}`} className="py-2">
                {item.jmlVote}
              </Link>
            </div>
          </div>
        ))}
        <div className="text-center my-3 underline">
          <Link href={`/supporter/klasemen/vote?search=${idBabak}`}>
            See All
          </Link>
        </div>
      </div>
      <div className="">
        <div
          className="px-4 py-8 my-2 bg-slate-700"
          // style={{ backgroundImage: `url(${bgImage2.src})` }}
        >
          <div className="text-center font-bold text-2xl text-white mb-4">
            SUPPORTER TV
          </div>
          {youtubeHome.map((item: youtube) => (
            <div className="" key={item.id}>
              <iframe
                className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                width="560"
                height="290"
                src={item.kode}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                allowFullScreen
              ></iframe>
            </div>
          ))}
          <div className="text-center text-sm text-white italic my-2">
            <p>Watch our videos on Youtube Channel.</p>
          </div>
          <div className="flex justify-center mt-4">
            <button className="flex justify-center items-center text-white border border-white rounded-md px-4 py-1">
              <Link href={``}>Watch Us</Link>
              <ArrowRight size={20} className="text-white opacity-50" />
            </button>
          </div>
        </div>
      </div>
      <div className="">
        <div className="grid grid-cols-1 mx-6 laptop:grid-cols-2 laptop:gap-5">
          {youtubeList.map((item: youtube) => (
            <div className="" key={item.id}>
              <iframe
                className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                width="560"
                height="290"
                src={item.kode}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>

      {logoSponsorA.length == 0 ? (
        <></>
      ) : (
        <div className="mb-[90px]">
          <CrossFadeImage gambar={logoSponsorA} />
        </div>
      )}

      <br />
      <div className="">
        <ProdukListSmt data={produkSmt} />
      </div>
      <div className="">
        <FollowUsHome data={followUs} />
      </div>
      <div className="my-10">
        <SponsorFooterList />
      </div>
    </div>
  );
}
