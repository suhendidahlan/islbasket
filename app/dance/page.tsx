"use client";
import ViewYoutube from "@/components/pageComponent/youtube/homeFooter";
import CrossFadeImage from "@/components/pageComponent/carousel/carouselPage";
import Image from "next/image";
import Link from "next/link";
import SponsorFooterList from "@/components/homepage/sponsorFooter";
import FollowUsHome from "@/components/pageComponent/followus/homePage";
import {
  artikel,
  babakDance,
  gambar,
  kompetisi,
  produkSmt,
  team,
  youtube,
} from "@prisma/client";
import HomeTV from "@/components/pageComponent/youtube/homeTV";
import ProdukListSmt from "@/components/pageComponent/produkSmt/produkSmt";
import { useEffect, useState } from "react";
import NavbarDance from "@/components/dance/navbar/navDance";

export default function Home() {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [logo, setLogo] = useState<team[]>([]);
  const [poster, setPoster] = useState<gambar[]>([]);
  const [logoSponsorA, setLogoSponsorA] = useState<gambar[]>([]);
  const [compFirst, setCompFirst] = useState<kompetisi>();
  const [newsList, setNewsList] = useState<artikel[]>([]);
  const [youtubeHome, setYoutubeHome] = useState<youtube[]>([]);
  const [youtubeList, setYoutubeList] = useState<youtube[]>([]);
  const [produkSmt, setProdukSmt] = useState<produkSmt[]>([]);
  const [followUs, setFollowUs] = useState<gambar[]>([]);
  const [voting, setVoting] = useState<babakDance[]>([]);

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
        setCompFirst(data.comp);
        setNewsList(data.newsList);
        setYoutubeHome(data.youtubeHome);
        setYoutubeList(data.youtubeList);
        setProdukSmt(data.produkSmt);
        setFollowUs(data.followUs);
        setVoting(data.voting);
      });
  };

  useEffect(() => {
    fetching(`/api/dance`);
  }, []);

  return (
    <div className="">
      <NavbarDance data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>

      <div className="mt-4">
        <div className="container flex overflow-x-scroll min-w-full bg-stone-100 p-4">
          {logo.map((item: team) => (
            <div className="mx-1 min-w-[80px]" key={item.id}>
              <Link href={`/dance/teams/${item.id}`}>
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
              <Link href={`/dance/vote/public?search=${item.id}`}>
                <Image
                  src={item.logo}
                  alt=""
                  width={300}
                  height={300}
                  className={`w-[330px] rounded-md grayscale-[90%] shadow-md`}
                />
              </Link>
            </div>
            <div className="flex justify-center">
              <Link href={`/dance/vote/public?search=${item.id}`}>
                <button className="font-bold active:bg-blue-200 shadow-md bg-white py-1 px-10 text-slate-700 border-[1px] border-slate-400 rounded-md">
                  Vote
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-stone-100 my-4">
        <div className="font-bold border-b text-xl my-2">News</div>
        {newsList.map((item: artikel) => (
          <div
            className="bg-stone-200 p-2 rounded-md text-sm m-1"
            key={item.id}
          >
            <Link href={`/news/${item.id}`}>
              <p>{item.title}</p>
            </Link>
          </div>
        ))}
        <div className="text-center my-2 underline">
          <Link href={`/news`}>Lihat Semua</Link>
        </div>
      </div>
      <HomeTV data={youtubeHome} />
      <ViewYoutube data={youtubeList} />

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
