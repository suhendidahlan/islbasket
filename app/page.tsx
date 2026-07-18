"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import ViewYoutube from "@/components/pageComponent/youtube/homeFooter";
import CrossFadeImage from "@/components/pageComponent/carousel/carouselPage";
import Image from "next/image";
import Link from "next/link";
import SponsorFooterList from "@/components/homepage/sponsorFooter";
import FollowUsHome from "@/components/pageComponent/followus/homePage";
import {
  artikel,
  gambar,
  kompetisi,
  produkSmt,
  team,
  User,
  youtube,
} from "@prisma/client";
import HomeTV from "@/components/pageComponent/youtube/homeTV";
import ProdukListSmt from "@/components/pageComponent/produkSmt/produkSmt";
import { useEffect, useRef, useState } from "react";
import LatestMatch from "@/components/homepage/latestMatch";
import bgImage1 from "@/public/bgimage1.jpg";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  gambar: string;
  href: string;
}

export default function Home() {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [logo, setLogo] = useState<team[]>([]);
  const [poster, setPoster] = useState<gambar[]>([]);
  const [logoSponsorA, setLogoSponsorA] = useState<gambar[]>([]);
  const [comp, setComp] = useState<kompetisi[]>([]);
  const [newsList, setNewsList] = useState<artikel[]>([]);
  const [youtubeHome, setYoutubeHome] = useState<youtube[]>([]);
  const [youtubeList, setYoutubeList] = useState<youtube[]>([]);
  const [produkSmt, setProdukSmt] = useState<produkSmt[]>([]);
  const [followUs, setFollowUs] = useState<gambar[]>([]);
  const [ticket, setTicket] = useState<gambar[]>([]);
  const [voting, setVoting] = useState<Props[]>([]);

  useEffect(() => {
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
          setComp(data.comp);
          setNewsList(data.newsList);
          setYoutubeHome(data.youtubeHome);
          setYoutubeList(data.youtubeList);
          setProdukSmt(data.produkSmt);
          setFollowUs(data.followUs);
          setVoting(data.voting);
          setTicket(data.ticket);
        });
    };
    fetching(`/api/home`);
  }, []);

  //LOGO SCROLL
  const [next, setNext] = useState(false);
  const [back, setBack] = useState(false);
  const itemRefs = useRef(new Map());
  const [indexMe, setIndexMe] = useState(0);
  useEffect(() => {
    const node = itemRefs.current.get(indexMe);
    if (node) {
      node.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [indexMe]);
  useEffect(() => {
    if (next) {
      if (indexMe >= logo.length) {
        setIndexMe(logo.length);
        setNext(false);
      } else {
        setIndexMe(indexMe + 5);
        setNext(false);
      }
    }
  }, [next]);
  useEffect(() => {
    if (back) {
      if (indexMe <= 0) {
        setIndexMe(0);
        setBack(false);
      } else {
        setIndexMe(indexMe - 5);
        setBack(false);
      }
    }
  }, [back]);

  //online ticket
  const [nextTiket, setNextTiket] = useState(false);
  const [backTiket, setBackTiket] = useState(false);
  const itemRefsTiket = useRef(new Map());
  const [indexMeTiket, setIndexMeTiket] = useState(0);
  useEffect(() => {
    const nodeTiket = itemRefsTiket.current.get(indexMeTiket);
    if (nodeTiket) {
      nodeTiket.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [indexMeTiket]);
  useEffect(() => {
    if (nextTiket) {
      if (indexMeTiket >= ticket.length) {
        setIndexMeTiket(ticket.length);
        setNextTiket(false);
      } else {
        setIndexMeTiket(indexMeTiket + 1);
        setNextTiket(false);
      }
    }
  }, [nextTiket]);
  useEffect(() => {
    if (backTiket) {
      if (indexMeTiket <= 0) {
        setIndexMeTiket(0);
        setBackTiket(false);
      } else {
        setIndexMeTiket(indexMeTiket - 1);
        setBackTiket(false);
      }
    }
  }, [backTiket]);
  const [butTiket, setButTiket] = useState(false);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div
        className={`mt-4 ease-out duration-300 ${logo.length == 0 ? `-translate-x-full absolute` : ``}`}
      >
        <div className="container flex overflow-x-scroll min-w-full bg-stone-100 p-4">
          {logo.map((item: team, i) => (
            <div
              className="mx-1 min-w-[80px]"
              key={item.id}
              ref={(el) => {
                if (el) {
                  itemRefs.current.set(i, el);
                } else {
                  itemRefs.current.delete(i);
                }
              }}
            >
              <Link href={`/teams/${item.id}`}>
                <Image
                  src={item.logo}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[80px] p-2 bg-white rounded-lg active:bg-blue-200"
                />
              </Link>
            </div>
          ))}
          <div className="min-w-[130px] p-5">
            <Link
              href={`/teams?search=first`}
              className="text-sm italic text-center underline active:bg-blue-200 text-slate-800"
            >
              See All
            </Link>
          </div>
          <div
            className={`active:bg-blue-200 text-stone-500 absolute top-[130px] left-0`}
            onClick={() => setBack(true)}
          >
            <IoIosArrowDropleftCircle size={35} className="opacity-50" />
          </div>
          <div
            className={`active:bg-blue-200 text-stone-500 absolute top-[130px] right-0`}
            onClick={() => setNext(true)}
          >
            <IoIosArrowDroprightCircle size={35} className="opacity-50" />
          </div>
        </div>
      </div>
      <div
        className={`text-center bg-center bg-cover`}
        style={{ backgroundImage: `url(${bgImage1.src})` }}
      >
        <LatestMatch />
      </div>
      <div className="">
        {poster.length == 0 ? (
          <></>
        ) : (
          <div className="">
            <CrossFadeImage gambar={poster} />
            <div className="h-[260px]"></div>
          </div>
        )}
      </div>
      <div className={`${comp.length > 0 ? `p-3 bg-stone-100` : `hidden`}`}>
        <div className="text-center font-bold text-xl my-5">
          REGISTRATION TERMS
        </div>
        <div className="">
          {comp.map((com, i) => (
            <div className={`my-4`} key={i}>
              <div className="active:bg-blue-200 my-1 flex justify-center">
                <Link href={`/registration?search=${com.id}`}>
                  <Image
                    src={com.poster}
                    alt=""
                    width={300}
                    height={300}
                    className={`w-[330px] rounded-md shadow-md`}
                  />
                </Link>
              </div>
              <div className="text-center my-3 italic">{com.title}</div>
              <div className="flex justify-center my-1">
                <Link href={`/registration?search=${com.id}`}>
                  <button className="active:bg-blue-200 shadow-md bg-white py-1 px-10 text-slate-700 border-[1px] border-slate-400 rounded-md">
                    See
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={`${voting.length > 0 ? `p-3 bg-stone-100` : `hidden`}`}>
        <div className="text-center font-bold text-xl my-5">VOTE YOURS</div>
        <div className="grid grid-cols-2 laptop:grid-cols-4 gap-x-1 gap-y-8">
          {voting.map((item, i) => (
            <div className={``} key={i}>
              <div className="active:bg-blue-200 my-1">
                <Link href={item.href}>
                  <Image
                    src={item.gambar}
                    alt=""
                    width={300}
                    height={300}
                    className={`w-[330px] rounded-md grayscale-[90%] shadow-md`}
                  />
                </Link>
              </div>
              <div className="text-center my-3 italic">{item.title}</div>
              <div className="flex justify-center my-1">
                <Link href={item.href}>
                  <button className="font-bold active:bg-blue-200 shadow-md bg-white py-1 px-10 text-slate-700 border-[1px] border-slate-400 rounded-md">
                    Vote
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <br />
      <div className="p-4 bg-stone-100 my-4">
        <div className="font-bold border-b text-xl my-2">News</div>
        <div className="laptop:grid laptop:grid-cols-2 laptop:gap-2">
          {newsList.map((item: artikel) => (
            <div
              className="bg-stone-200 p-2 rounded-md text-sm m-1"
              key={item.id}
            >
              <Link href={`/news/${item.id}`} className="active:bg-blue-200">
                <p>{item.title}</p>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center my-2 underline">
          <Link href={`/news`} className="active:bg-blue-200">
            Lihat Semua
          </Link>
        </div>
      </div>
      <div className={`my-5 ${ticket.length == 0 ? `hidden` : ``}`}>
        <div className="text-center font-bold text-xl my-2">Online Tickets</div>
        <div className="flex items-center">
          <div
            className={`active:bg-blue-200 w-[8%]`}
            onClick={() => setBackTiket(true)}
          >
            <IoIosArrowDropleftCircle size={30} className="opacity-50" />
          </div>
          <div className="flex overflow-x-hidden w-[84%]">
            {ticket.map((img, i) => (
              <div
                className="min-w-full m-1 active:bg-blue-200"
                key={i}
                ref={(el) => {
                  if (el) {
                    itemRefsTiket.current.set(i, el);
                  } else {
                    itemRefsTiket.current.delete(i);
                  }
                }}
              >
                <Link href={`/ticket`}>
                  <Image
                    src={img.image}
                    alt=""
                    width={500}
                    height={500}
                    className="w-screen laptop:w-[500px] rounded-md"
                  />
                </Link>
              </div>
            ))}
          </div>
          <div
            className={`active:bg-blue-200 w-[8%]`}
            onClick={() => setNextTiket(true)}
          >
            <IoIosArrowDroprightCircle size={30} className="opacity-50" />
          </div>
        </div>
        <div className="flex justify-center my-3">
          <button
            className={`flex items-center border border-slate-400 rounded-md py-1 ${butTiket ? `px-16 justify-between bg-stone-100` : `px-4 justify-center`}`}
            onClick={() => setButTiket(true)}
          >
            <Link href={`/ticket`}>
              {butTiket ? `Ordering...` : `Order Now`}
            </Link>
            <ArrowRight size={20} className="opacity-50" />
          </button>
        </div>
      </div>
      <HomeTV data={youtubeHome} />
      <ViewYoutube data={youtubeList} />
      <div className="">
        {logoSponsorA.length == 0 ? (
          <></>
        ) : (
          <div className="mb-[90px]">
            <CrossFadeImage gambar={logoSponsorA} />
          </div>
        )}
      </div>
      <br />
      <div className="mt-[100px] laptop:mt-[250px]">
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
