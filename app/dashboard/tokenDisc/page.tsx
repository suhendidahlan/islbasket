"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { itemsTokenDisc, produk, tokenDisc } from "@prisma/client";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { DeleteButtonTokenDisc } from "@/components/dashboard/tokenDisc/button";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { IoMdClose } from "react-icons/io";
import { BsCopy } from "react-icons/bs";
import { FaCheckCircle } from "react-icons/fa";

const TokenDiscPage = () => {
  const [token, setToken] = useState<tokenDisc[]>([]);
  const [items, setItems] = useState<itemsTokenDisc[]>([]);
  const [allProduk, setAllProduk] = useState<produk[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setToken(data.token);
          setItems(data.items);
          setAllProduk(data.allProduk);
        });
    };
    fetching(`/api/dashboard/tokenDisc`);
  }, []);

  //klik
  const [klik, setKlik] = useState(false);
  const [myToken, setMyToken] = useState("");
  const { debounce } = useDebounce();
  const [copy, setCopy] = useState("");
  const [alertCop, setAlertCop] = useState(false);
  const copyText = () => {
    navigator.clipboard.writeText(copy).then(() => {
      setAlertCop(true);
    });
    setCopy("");
  };
  const killAlert = () => {
    setAlertCop(false);
  };
  const debounceKill = debounce(killAlert, 3000);
  useEffect(() => {
    if (copy !== "") {
      copyText();
    }
  }, [copy]);
  useEffect(() => {
    if (alertCop == true) {
      debounceKill();
    }
  }, [alertCop]);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            TOKEN DISC LIST
          </div>
          <Link
            href={`/dashboard/tokenDisc/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="hidden laptop:block laptop:w-[20%]">Token</div>
          <div className="w-[40%]">For</div>
          <div className="w-[15%] px-2">Jml</div>
          <div className="w-[20%] px-2">Acitve</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {token.map((item: tokenDisc, no: any) => {
            const active = items.filter(
              (dt) => dt.idToken === item.id && dt.isActive == true,
            );
            const nonActive = items.filter(
              (dt) => dt.idToken === item.id && dt.isActive == false,
            );
            const prd = allProduk.filter((dt) => dt.id === item.forProduct)[0];
            return (
              <div
                className="flex border-b mx-4 text-sm items-center p-1"
                key={item.id}
              >
                <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
                <div className="hidden laptop:block laptop:w-[20%] laptop:px-2">
                  {item.token}
                </div>
                <div
                  className="w-[40%] px-2"
                  onClick={() => {
                    setKlik(true);
                    setMyToken(item.token);
                  }}
                >
                  {item.forProduct !== "all" ? (
                    <div className="flex items-center">
                      <Image
                        src={"/empty.jpg"}
                        alt=""
                        width={100}
                        height={100}
                        className="w-[50px]"
                      />
                      <p>{prd.title}</p>
                    </div>
                  ) : (
                    <div className="">Semua Produk</div>
                  )}
                </div>
                <div className="w-[15%] px-2">
                  {item.kategori === "percent" ? (
                    <div className="">{item.jumlah} %</div>
                  ) : (
                    <div className="">{rupiah.format(item.jumlah)}</div>
                  )}
                </div>
                <div className="w-[20%] px-2 flex justify-around items-center">
                  <div className="text-green-600">{active.length}</div>
                  <div className="text-red-600">{nonActive.length}</div>
                </div>
                <div className="flex items-center justify-between w-[20%] px-2">
                  <Link
                    href={`/dashboard/jenis/edit/${item.id}`}
                    className="w-full hover:opacity-50 mx-1 p-1"
                  >
                    <BiEditAlt size={20} className="text-stone-500" />
                  </Link>
                  <DeleteButtonTokenDisc id={item.id} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } w-full bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4">
            <p className="font-bold text-xl text-center bg-stone-100 rounded-md p-2">
              TOKEN ID
            </p>
            <div className="my-3">
              <div className="flex justify-around items-center my-5">
                <div className="">{myToken}</div>
                <div className="" onClick={() => setCopy(myToken)}>
                  <BsCopy size={20} />
                </div>
              </div>
            </div>
            <div className="text-center my-4 bg-stone-100 mx-2 p-2">
              <p>Silahkan copy token diskon tersebut</p>
            </div>
            <div className="text-center text-xs italic text-slate-500 mb-2">
              <p>Cek kembali token yang sudah digunakan</p>
            </div>
          </div>
          {alertCop == false ? (
            <></>
          ) : (
            <div className="absolute top-20 right-10 bg-slate-900/80 rounded-md flex justify-center items-center p-2">
              <FaCheckCircle size={20} className="text-green-600" />
              <p className="text-white mx-2">Token Diskon berhasil disalin !</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TokenDiscPage;
