"use client";
import React, { useEffect, useState } from "react";
import type {
  cartDok,
  hariKe,
  kategoriRegional,
  kompetisi,
  nomorTanding,
  pertandingan,
} from "@prisma/client";
import Navbar from "@/components/pageComponent/navbar/page";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { CgOptions } from "react-icons/cg";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { TfiArrowLeft, TfiClose } from "react-icons/tfi";
import { RiShoppingBag3Line } from "react-icons/ri";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { FaDeleteLeft } from "react-icons/fa6";
import { ImagePemain } from "@/components/registration/pemain/imagePemain";
import { ImageDok } from "@/components/pageComponent/image/dokumentasi";

const ListTeamPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const day = params.get("day");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [allCom, setAllCom] = useState<kompetisi[]>([]);
  const [com, setCom] = useState<kompetisi>();
  const [allReg, setAllReg] = useState<kategoriRegional[]>([]);
  const [reg, setReg] = useState<kategoriRegional>();
  const [noTan, setNoTan] = useState<nomorTanding[]>([]);
  const [myDays, setMyDays] = useState<hariKe[]>([]);
  const [result, setResult] = useState<hariKe[]>([]);
  const [allMatches, setAllMatches] = useState<pertandingan[]>([]);
  const [cart, setCart] = useState<cartDok[]>([]);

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
          setNoTan(data.noTan);
          setMyDays(data.myDays);
          setResult(data.myDays);
          setAllMatches(data.allMatches);
          setCart(data.cart);
        });
    };
    fetching(`/api/dokumentasi?search=${search}`);
  }, [search]);

  // matches
  const [hover, setHover] = useState("");
  const router = useRouter();

  //filter
  const [klik, setKlik] = useState(false);
  const [klikHari, setKlikHari] = useState(false);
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

  //filter days
  useEffect(() => {
    if (day !== "all") {
      const myprt = myDays.filter((dy) => dy.id === day);
      setResult(myprt);
    } else {
      setResult(myDays);
    }
  }, [day]);

  //
  // Cart
  const [cartBut, setCartBut] = useState(false);
  const [totalHarga, setTotalHarga] = useState(0);
  useEffect(() => {
    const hargaAll = cart.reduce((a, b) => a + b.harga, 0);
    setTotalHarga(hargaAll);
  }, [cart]);

  //view
  const [view, setView] = useState(false);
  const [myView, setMyView] = useState<cartDok>();

  //del cart
  const [idCartDel, setIdCartDel] = useState("");
  const [resDelCart, setResDelCart] = useState("");
  const [delCartLoad, setDelCartLoad] = useState("");
  useEffect(() => {
    const fetchDel = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResDelCart(data.res);
          setCart(data.myCart);
        });
    };
    if (idCartDel !== "") {
      fetchDel(
        `/api/dokumentasi/id/delCart?idUser=${user?.id}&idCart=${idCartDel}`,
      );
    }
  }, [idCartDel]);
  useEffect(() => {
    if (resDelCart === "success") {
      setIdCartDel("");
      setResDelCart("");
      setDelCartLoad("");
    }
  }, [resDelCart]);

  //checkout
  const [submitCheckoutSingle, setSubmitCheckoutSingle] = useState("");
  const [submitCheckout, setSubmitCheckout] = useState("");
  const [resCheckout, setResCheckout] = useState("");
  const [idTrans, setIdTrans] = useState("");
  const [checkLoad, setCheckLoad] = useState(false);

  useEffect(() => {
    const fetchEdit = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cart }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResCheckout(data.res);
          setIdTrans(data.idTrans);
        });
    };
    if (submitCheckout !== "") {
      fetchEdit(`/api/dokumentasi/checkout?idUser=${user?.id}`);
    }
  }, [submitCheckout]);

  useEffect(() => {
    if (resCheckout === "success") {
      redirect(`/documentation/checkout/user?idTrans=${idTrans}`);
    } else if (resCheckout === "failed") {
      setCheckLoad(false);
    }
  }, [resCheckout]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="mb-10 laptop:mt-10">
        <div className="laptop:flex laptop:justify-center">
          <div className="laptop:w-[80%] laptop:p-4">
            <div className="laptop:w-1/2 flex justify-between items-center text-xs laptop:text-[15px] laptop:mx-10 mx-8 my-4 py-2">
              <div className="">
                <p className="text-slate-500 mb-1">Competition :</p>
                <p className="font-bold">{com?.title}</p>
              </div>
              <div className="">
                <p className="text-slate-500 mb-1">Regional / Series :</p>
                <p className="font-bold">{reg?.title}</p>
              </div>
            </div>
            <div className="text-center bg-stone-100 p-2 m-2">
              Picture Documentary
            </div>
            <div className="my-4">
              <div className="flex px-4 py-2 justify-around items-center mt-4 cursor-pointer">
                <div
                  onClick={() => setKlik(!klik)}
                  className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
                >
                  <div className="tracking-wider font-bold active:bg-blue-200">
                    Filter
                  </div>
                  <CgOptions className="active:bg-blue-200" size={20} />
                </div>
                <div
                  onClick={() => setKlikHari(!klikHari)}
                  className="border border-slate-300 rounded-md px-3 py-2 active:bg-blue-200"
                >
                  <RiCalendarScheduleLine className="" size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="laptop:flex laptop:justify-center">
          <div className="laptop:w-[80%]">
            {result.map((item: hariKe) => {
              const match: pertandingan[] = allMatches.filter(
                (dt) => dt.idHari === item.id,
              );
              return (
                <div className="mb-5" key={item.id}>
                  <div
                    className={`flex justify-between items-center px-4 py-1 my-2 ${match.length == 0 ? `hidden` : ``}`}
                  >
                    <div className="font-bold text-sm laptop:text-[16px]">
                      {item.title}
                    </div>
                    <div className="">
                      <Image
                        src={com?.logo || "/user.jpg"}
                        alt=""
                        width={50}
                        height={50}
                        className="laptop:w-[30px] w-[20px]"
                      />
                    </div>
                  </div>
                  <div className="">
                    {match.map((prt: pertandingan) => {
                      const nt = noTan.filter(
                        (dt) => dt.id === prt.idNomorTanding,
                      )[0];
                      return (
                        <div className="" key={prt.id}>
                          <div
                            className={
                              hover
                                ? `mx-2 mb-3 hover:bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90% cursor-pointer border-b`
                                : `mx-2 mb-3 cursor-pointer border-b`
                            }
                            onMouseEnter={() => setHover(prt.id)}
                            onMouseLeave={() => setHover("")}
                          >
                            <div className="flex items-center laptop:px-5">
                              <div
                                className={`${nt.warna} ${nt.textColor} w-[10%] text-[10px] laptop:text-[14px] rounded-md leading-[10px] p-1 m-1 text-center tracking-wider font-bold`}
                              >
                                {prt.nomorTanding}
                              </div>
                              <div className="w-[80%] flex items-center py-2 laptop:py-3">
                                <div className="flex items-center w-[42%]">
                                  <Link
                                    href={`/documentation/id?search=${prt.id}`}
                                    className={`active:bg-blue-200 w-[80%] text-end text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px] ${
                                      hover === prt.id
                                        ? `text-white`
                                        : `text-slate-800`
                                    }`}
                                  >
                                    {prt.timA}
                                  </Link>
                                  <div className="w-[20%] flex justify-center">
                                    <Image
                                      src={prt.logoA}
                                      alt=""
                                      width={100}
                                      height={100}
                                      className="w-[40px]"
                                    />
                                  </div>
                                </div>
                                <div className="w-[16%] text-center mx-2 font-bold">
                                  {prt.scoreA !== "-" || prt.scoreB !== "-" ? (
                                    <div className="text-[13px] laptop:text-[18px] leading-[11px] px-1 py-2 text-white rounded-md bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90%">
                                      {prt.scoreA} - {prt.scoreB}
                                    </div>
                                  ) : (
                                    <div
                                      className={
                                        hover === prt.id
                                          ? `text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-white text-white rounded-md`
                                          : `text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-stone-300 rounded-md`
                                      }
                                    >
                                      {prt.pukul}
                                    </div>
                                  )}
                                </div>
                                <div className="flex items-center w-[42%]">
                                  <div className="w-[20%] flex justify-center">
                                    <Image
                                      src={prt.logoB}
                                      alt=""
                                      width={100}
                                      height={100}
                                      className="w-[40px]"
                                    />
                                  </div>
                                  <Link
                                    href={`/documentation/id?search=${prt.id}`}
                                    className={`active:bg-blue-200 w-[80%] text-start text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px] ${
                                      hover === prt.id
                                        ? `text-white`
                                        : `text-slate-800`
                                    }`}
                                  >
                                    {prt.timB}
                                  </Link>
                                </div>
                              </div>
                              <div className="hidden laptop:flex laptop:text-[13px]/3">
                                <div className="italic">{prt.babak}</div>
                                <div className="">at {prt.venue}</div>
                              </div>
                              <div className="w-[10%] flex justify-center">
                                <Link
                                  href={`/documentation/id?search=${prt.id}`}
                                  className="active:bg-blue-200"
                                >
                                  <FiArrowRight
                                    className={
                                      hover === prt.id
                                        ? `text-white delay-100 duration-200 ease-out`
                                        : `opacity-50`
                                    }
                                    size={hover === prt.id ? 20 : 16}
                                  />
                                </Link>
                              </div>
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
      </div>
      <div
        className={`${
          klikHari
            ? `top-0 ease-out opacity-100`
            : `-top-[100%] ease-out opacity-0`
        } bg-stone-500/80 fixed w-screen h-screen z-50 duration-300 delay-300 laptop:flex laptop:justify-center`}
      >
        <div className="mt-28 bg-white p-4 rounded-xl min-h-[90%] laptop:w-[80%]">
          <div className="flex justify-end">
            <button
              onClick={() => {
                setKlikHari(!klikHari);
              }}
              className="active:bg-blue-200 font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <TfiClose size={20} />
            </button>
          </div>
          <div className="mt-4 mx-4">
            <div className="bg-stone-100 p-2">
              <p className="font-bold text-xl">Filter Days</p>
            </div>
            <div>
              <div className="my-2 h-[500px] overflow-y-scroll">
                {myDays.map((item: hariKe) => (
                  <div
                    className="my-2 p-2 w-full border-b-[1px] active:bg-blue-200 cursor-pointer"
                    key={item.id}
                    onClick={() => {
                      setKlikHari(false);
                      router.push(
                        `/documentation?search=${search}&day=${item.id}`,
                      );
                    }}
                  >
                    {item.title}
                  </div>
                ))}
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
                    <Link href={`/documentation?search=${item.id}&day=all`}>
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

      <div
        className={`${cart.length > 0 ? `` : `hidden`}`}
        onClick={() => setCartBut(true)}
      >
        <div className="active:bg-slate-600 bg-slate-800 w-min p-4 rounded-full fixed top-[150px] right-4 cursor-pointer md:right-8">
          <RiShoppingBag3Line
            color="white"
            className="w-7 h-7 md:w-10 md:h-10"
          />
        </div>
        <div className="bg-red-500 text-white font-bold w-min p-2 rounded-full fixed top-[180px] right-14 cursor-pointer md:right-10">
          {cart.length}
        </div>
      </div>
      <div
        className={`${
          cartBut ? `opacity-100` : `-translate-x-full opacity-0`
        } top-0 text-[18px] bg-white duration-300 delay-300 ease-out z-50 fixed w-full h-screen`}
      >
        <div
          className="m-2 p-2 active:bg-blue-200 w-1/4 cursor-pointer"
          onClick={() => {
            setCartBut(false);
          }}
        >
          <TfiClose size={25} className={``} />
        </div>
        <div className="bg-stone-100 text-center p-2 my-2 font-bold">
          My Cart Picture
        </div>
        <div className="m-2">
          <div className="my-2 h-[700px] overflow-y-scroll">
            <div className="grid grid-cols-2 gap-2 laptop:grid-cols-6">
              {cart.map((crt, i) => {
                return (
                  <div className="text-sm my-1" key={crt.id}>
                    <div
                      className=""
                      onClick={() => {
                        setMyView(crt);
                        setView(true);
                      }}
                    >
                      <ImageDok
                        src={crt?.keyGambar || "/user.jpg"}
                        alt="gambar"
                        width={330}
                        height={330}
                        myClass="w-[100%] rounded-md"
                      />
                    </div>
                    <div className="flex justify-between items-center my-1">
                      <div className="p-1 border-[1px] border-slate-300 rounded-md text-[13px] text-center">
                        {rupiah.format(crt?.harga || 0)}
                      </div>
                      <div
                        onClick={() => {
                          setIdCartDel(crt.id);
                          setDelCartLoad(crt.id);
                        }}
                        className="p-1 text-red-500 border-[1px] border-white rounded-md text-[13px] text-center"
                      >
                        {delCartLoad === crt.id ? (
                          `Deleting...`
                        ) : (
                          <FaDeleteLeft size={25} />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {cart.length == 0 && (
              <div className="text-center italic text-sm">
                Data Tidak Ditemukan.
              </div>
            )}
            <div className="border-t py-2">
              {cart.length > 0 && (
                <div className="text-center text-xl italic">
                  Total : {rupiah.format(totalHarga)}
                </div>
              )}
            </div>
            <div
              className={`${cart.length > 0 ? `` : `translate-x-full overflowx-hidden`} duration-300 ease-out`}
            >
              <div
                onClick={() => {
                  setSubmitCheckout("submit");
                  setCheckLoad(true);
                }}
                className={`${checkLoad == true ? `italic opacity-80` : ``} mx-[15%] bg-slate-800 text-white p-2 mx-1 rounded-xl text-center`}
              >
                <button>
                  {checkLoad == true ? `Processing...` : `Checkout Now`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          view
            ? `top-0 ease-out opacity-100`
            : `left-[-100%] ease-out opacity-0`
        } bg-stone-500/90 fixed w-screen laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="">
          <div className="flex justify-start mx-4 my-10">
            <button
              onClick={() => {
                setView(!view);
              }}
              className="active:bg-blue-200 font-bold text-white rounded-md cursor-pointer"
            >
              <TfiClose size={30} />
            </button>
          </div>
          <div className="my-[180px]">
            <div>
              <div className="">
                <p
                  className={`absolute text-[40px] font-bold text-center w-full text-white opacity-50 top-[330px]`}
                >
                  ISL FUTSAL
                </p>
                <div className="flex justify-center">
                  <Image
                    src={myView?.gambar || "/kosong.png"}
                    alt="gambar"
                    width={330}
                    height={330}
                    className="w-[100%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
