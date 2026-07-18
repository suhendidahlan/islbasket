"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ticket } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { Html5QrcodeScanner } from "html5-qrcode";
import Link from "next/link";
import { IoMdLogOut } from "react-icons/io";

const DELAY = 1000;

const ScanTiket = () => {
  //   const [tiket, setTiket] = useState<ticket>();
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<ticket>();
  const { debounce } = useDebounce();

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setResult(data.data);
      });
  };

  const performSearch = () => {
    if (search !== "") {
      fetching(`/api/scan/ticket?search=${search}`);
    } else {
      fetching(`/api/scan/ticket`);
    }
  };

  const scan = () => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        qrbox: {
          width: 250,
          height: 250,
        },
        fps: 5,
        rememberLastUsedCamera: true,
      },
      /* verbose= */ false
    );
    scanner.render(success, error);
    function success(result: any) {
      scanner.clear();
      setSearch(result);
    }
    function error(err: any) {
      console.warn(err);
    }
  };

  const debouncedSearch = debounce(performSearch, DELAY);
  const refresh = () => {
    setSearch("");
  };
  const reload = debounce(refresh, 2000);

  useEffect(() => {
    debouncedSearch();
    scan();
  }, [search]);

  useEffect(() => {
    if (result) {
      reload();
    }
  }, [result]);

  return (
    <div className="p-6">
      <ScrollToTop />
      <div className="flex justify-between">
        <div className="">
          <Image src="/sbc24.png" alt="" width={120} height={120} />
        </div>
        <div className="flex justify-end items-center">
          <Link href="/" className="text-xs font-bold text-slate-500 italic">
            Log out
          </Link>
          <Link href="/" className="px-2">
            <IoMdLogOut size={30} className="text-slate-900" />
          </Link>
        </div>
      </div>
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            SCAN CEK STATUS TICKET
          </div>
        </div>
        <div className="">
          <p>Search Player :</p>
          <input
            type="text"
            className="bg-stone-100 rounded-md p-2"
            value={search}
            onChange={(e: any) => {
              setSearch(e.target.value);
            }}
          />
          <button value={""} onClick={(e: any) => setSearch(e.target.value)}>
            del
          </button>
        </div>
        {result ? (
          <div className="">
            <div className="">
              <p>ID Ticket :</p>
              <div className="">{result.id}</div>
            </div>
            <div className="">
              <p>Name :</p>
              <div className="">{result.nama}</div>
            </div>
            <div className="">
              {result.isActive == true ? (
                <div className="bg-green-500 text-xl text-white font-bold p-2 text-center">
                  ACTIVE
                </div>
              ) : (
                <div className="bg-red-500 text-xl text-white font-bold p-2 text-center">
                  NOT ACTIVE
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="">
            <div className="">no data</div>
          </div>
        )}
      </div>
      <div className="mx-4 my-32">
        <div id="reader"></div>
      </div>
    </div>
  );
};

export default ScanTiket;
