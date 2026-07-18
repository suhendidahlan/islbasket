"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { redirect, useSearchParams } from "next/navigation";
import Image from "next/image";
import { cartDok, imageDok, imageDokTrans, pertandingan } from "@prisma/client";
import { RiShoppingBag3Line } from "react-icons/ri";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { TfiClose } from "react-icons/tfi";
import Link from "next/link";
import { FaDeleteLeft } from "react-icons/fa6";
import { ImageDok } from "@/components/pageComponent/image/dokumentasi";

const ListTeamPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [match, setMatch] = useState<pertandingan>();
  const [gambar, setGambar] = useState<imageDok[]>([]);
  const [cart, setCart] = useState<cartDok[]>([]);
  const [myPict, setMyPict] = useState<imageDokTrans[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setMatch(data.match);
          setGambar(data.gambar);
          setCart(data.cart);
          setMyPict(data.myPict);
        });
    };
    fetching(`/api/dokumentasi/id?search=${search}`);
  }, []);

  // Cart
  const [cartBut, setCartBut] = useState(false);
  const [totalHarga, setTotalHarga] = useState(0);
  useEffect(() => {
    const hargaAll = cart.reduce((a, b) => a + b.harga, 0);
    setTotalHarga(hargaAll);
  }, [cart]);

  //view
  const [view, setView] = useState(false);
  const [myView, setMyView] = useState<imageDok>();
  const [isBeli, setIsBeli] = useState(false);
  const [downLoading, setDownLoading] = useState(false);
  useEffect(() => {
    const isBuy = myPict.filter((dt) => dt.idImage === myView?.id);
    if (isBuy.length > 0) {
      setIsBeli(true);
    } else {
      setIsBeli(false);
    }
  }, [myView]);

  //download
  const [imgDown, setImgDown] = useState("");
  const [res, setRes] = useState("");
  useEffect(() => {
    const fetchImg = async (url: string) => {
      const data = await fetch(url);
      const response = await data.blob();
      // 3. Buat URL sementara untuk Blob tersebut
      const myUrl = URL.createObjectURL(response);
      const link = document.createElement("a");
      link.href = myUrl;
      link.setAttribute("download", `${imgDown}`); // Forces download instead of opening in browser
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setImgDown("");
      setRes("");
      setView(false);
      setDownLoading(false);
    };
    if (imgDown !== "") {
      fetchImg(`/api/dokumentasi/download?key=${imgDown}`);
    }
  }, [imgDown]);

  //add Single Cart
  const [submitAdd, setSubmitAdd] = useState("");
  const [resAdd, setResAdd] = useState("");
  const [addLoading, setAddLoading] = useState(false);
  useEffect(() => {
    const fetchAddCart = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ myView }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResAdd(data.res);
          setCart(data.myCart);
        });
    };
    if (submitAdd !== "") {
      fetchAddCart(`/api/dokumentasi/id/addCart?idUser=${user.id}`);
    }
  }, [submitAdd]);
  useEffect(() => {
    if (resAdd === "success") {
      setView(false);
      setSubmitAdd("");
      setResAdd("");
      setAddLoading(false);
    }
  }, [resAdd]);

  useEffect(() => {
    if (cart.length == 0) {
      setCartBut(false);
    }
  }, [cart]);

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
        `/api/dokumentasi/id/delCart?idUser=${user.id}&idCart=${idCartDel}`,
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

  //delete
  interface PropsDel {
    idItem: string;
  }
  [];
  const [itemDel, setItemDel] = useState<PropsDel[]>([]);
  const [itemDelFix, setItemDelFix] = useState<imageDok[]>([]);
  const [checking, setChecking] = useState("");
  const [submitDel, setSubmitDel] = useState("");
  const [resDel, setResDel] = useState("");
  useEffect(() => {
    if (checking !== "") {
      const idP = itemDel.filter((dt) => dt.idItem === checking);
      if (idP.length > 0) {
        const idNew = itemDel.filter((dt) => dt.idItem !== checking);
        setItemDel(idNew);
        setChecking("");
      } else {
        const ply = {
          idItem: checking,
        };
        setItemDel([...itemDel, ply]);
        setChecking("");
      }
    }
  }, [checking]);

  useEffect(() => {
    itemDel.map((dt) => {
      const img = gambar.filter((im) => im.id === dt.idItem)[0];
      setItemDelFix([...itemDelFix, img]);
    });
  }, [itemDel]);

  useEffect(() => {
    const fetchDel = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ itemDelFix }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResDel(data.res);
        });
    };
    if (submitDel !== "") {
      fetchDel(`/api/dokumentasi/vendor/delete`);
    }
  }, [submitDel]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setMatch(data.match);
          setGambar(data.gambar);
          setResDel("");
          setItemDel([]);
          setItemDelFix([]);
          setSubmitDel("");
        });
    };
    if (resDel === "success") {
      fetching(`/api/dokumentasi/vendor?search=${search}`);
    }
  }, [resDel]);

  //checkout
  const [submitCheckoutSingle, setSubmitCheckoutSingle] = useState("");
  const [submitCheckout, setSubmitCheckout] = useState("");
  const [resCheckout, setResCheckout] = useState("");
  const [idTrans, setIdTrans] = useState("");
  const [checkLoad, setCheckLoad] = useState(false);

  //single checkout
  useEffect(() => {
    const fetchEditSingle = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ myView }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResCheckout(data.res);
          setIdTrans(data.idTrans);
        });
    };
    if (submitCheckoutSingle !== "") {
      fetchEditSingle(`/api/dokumentasi/checkout/single?idUser=${user.id}`);
    }
  }, [submitCheckoutSingle]);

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
      fetchEdit(`/api/dokumentasi/checkout?idUser=${user.id}`);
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
      <div className={`mx-2 my-3 cursor-pointer border-y`}>
        <div className="laptop:px-5 mt-5">
          <div className="flex items-center py-2 laptop:py-3">
            <div className="flex items-center w-[42%]">
              <div
                className={`active:bg-blue-200 w-[80%] text-end text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px]}`}
              >
                {match?.timA}
              </div>
              <div className="w-[20%] flex justify-center">
                <Image
                  src={match?.logoA || "/kosong.png"}
                  alt=""
                  width={100}
                  height={100}
                  className="w-[40px]"
                />
              </div>
            </div>
            <div className="w-[16%] text-center mx-2 font-bold">
              {match?.scoreA !== "-" || match?.scoreB !== "-" ? (
                <div className="text-[13px] laptop:text-[18px] leading-[11px] px-1 py-2 text-white rounded-md bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90%">
                  {match?.scoreA} - {match?.scoreB}
                </div>
              ) : (
                <div
                  className={`text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-stone-300 rounded-md`}
                >
                  {match?.pukul}
                </div>
              )}
            </div>
            <div className="flex items-center w-[42%]">
              <div className="w-[20%] flex justify-center">
                <Image
                  src={match?.logoB || "/kosong.png"}
                  alt=""
                  width={100}
                  height={100}
                  className="w-[40px]"
                />
              </div>
              <Link
                href={`/documentation/id?search=${match?.id}`}
                className={`active:bg-blue-200 w-[80%] text-start text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px]}`}
              >
                {match?.timB}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-between text-center bg-stone-100 p-2 m-2 text-sm">
        <div className="">{match?.hariKe}</div>
        <div className="">{match?.nomorTanding}</div>
      </div>
      <div className="m-2 grid grid-cols-2 gap-2 laptop:grid-cols-6">
        {gambar.map((item) => {
          const idItm = itemDel.filter((dt) => dt.idItem === item.id);
          return (
            <div
              className={`${idItm.length > 0 ? `opacity-50` : ``} cursor-pointer`}
              key={item.id}
              onClick={() => {
                setMyView(item);
                setView(true);
              }}
            >
              <ImageDok
                src={item.keyGambar}
                alt="gambar"
                width={200}
                height={200}
                myClass="rounded-md w-[100%]"
              />
            </div>
          );
        })}
      </div>
      <div className={`${itemDel.length > 0 ? `` : `hidden`}`}>
        <div className="text-center my-3">Item : {itemDel.length} gambar</div>
        <div
          onClick={() => setSubmitDel("del")}
          className="bg-slate-800 p-2 my-4 mx-10 rounded-md text-white text-center"
        >
          <button>Delete</button>
        </div>
      </div>
      <div
        className={`${
          view
            ? `top-0 ease-out opacity-100`
            : `left-[-100%] ease-out opacity-0`
        } bg-stone-500/90 fixed w-screen laptop:w-[100%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="laptop:mx-[30%]">
          <div className="flex justify-start mx-4 my-5">
            <button
              onClick={() => {
                setView(!view);
              }}
              className="active:bg-blue-200 font-bold text-white rounded-md cursor-pointer"
            >
              <TfiClose size={30} />
            </button>
          </div>
          <div className="my-[180px] laptop:my-[10%]">
            <div>
              <div className="">
                <p
                  className={`${isBeli == true || myView?.harga == 0 ? `hidden` : `absolute text-[40px] laptop:text-[60px] font-bold text-center w-full text-white opacity-50 top-[330px] laptop:left-[25px]`}`}
                >
                  ISL FUTSAL
                </p>
                <div className="flex justify-center">
                  <ImageDok
                    src={myView?.keyGambar || "/user.jpg"}
                    alt="gambar"
                    width={330}
                    height={330}
                    myClass="w-[100%]"
                  />
                </div>
                {isBeli == true || myView?.harga == 0 ? (
                  <div className="my-4">
                    <p className="my-4 text-white italic text-center text-sm">
                      Click download for original file.
                    </p>
                    <div
                      className={`${downLoading == true ? `opacity-50 italic` : ``} mx-[30%] bg-slate-800 text-white p-2 mx-1 rounded-md text-center`}
                      onClick={() => {
                        setImgDown(myView?.keyGambar || "");
                        setDownLoading(true);
                      }}
                    >
                      {downLoading == true ? `Downloading...` : `Download`}
                    </div>
                  </div>
                ) : (
                  <div className="">
                    <div className="my-5 p-1 bg-stone-500/90 mx-[30%] border-[1px] border-white rounded-xl text-white text-[16px] text-center">
                      {rupiah.format(myView?.harga || 0)}
                    </div>
                    <p className="my-4 text-white italic text-center text-sm">
                      Checkout for download original file.
                    </p>
                    {session ? (
                      <div className="flex justify-center my-3">
                        <div
                          className={`${addLoading == true ? `opacity-50` : ``} bg-stone-100 py-2 px-14 mx-1 rounded-md`}
                          onClick={() => {
                            setSubmitAdd("add");
                            setAddLoading(true);
                          }}
                        >
                          {addLoading == true ? `Adding...` : `Add`}
                        </div>
                        <div
                          className={`${checkLoad == true ? `italic opacity-80` : ``} bg-slate-800 text-white p-2 mx-1 rounded-md`}
                          onClick={() => {
                            setSubmitCheckoutSingle("submit");
                            setCheckLoad(true);
                          }}
                        >
                          {checkLoad == true ? `Processing...` : `Checkout Now`}
                        </div>
                      </div>
                    ) : (
                      <div className="">
                        <p className="my-4 text-white italic text-center text-sm">
                          Untuk melakukan checkout, anda harus memiliki account.
                          Silahkan Login / Registrasi Account terlebih dahulu.
                        </p>
                        <div className="text-center bg-slate-800 text-white p-2 mx-1 rounded-md mx-[30%] active:opacity-50">
                          <Link href={`/login`}>Login</Link>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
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
                    <div className="">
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
    </div>
  );
};

export default ListTeamPage;
