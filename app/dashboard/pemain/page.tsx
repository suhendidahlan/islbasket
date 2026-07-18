"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { pemain } from "@prisma/client";
import { DeleteButton } from "@/components/dashboard/competition/button";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import { ImageEvent } from "@/components/pageComponent/image/event";

const DELAY = 2000;

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}

const CompetitionPage = ({ searchParams }: HomeProps) => {
  const currentPage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "10");
  const [totalPemain, setTotalPemain] = useState<number>(0);
  const [pemainPag, setPemainPag] = useState<pemain[]>([]);

  const [pemain, setPemain] = useState<pemain[]>([]);
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<pemain[]>([]);
  const { debounce } = useDebounce();

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setPemain(data.pemain);
        setPemainPag(data.pemainPag);
        setTotalPemain(data.totalPemain);
      });
  };

  const performSearch = () => {
    if (search !== "") {
      const data = pemain.filter((item) => {
        return (
          item.id?.toLowerCase().includes(search.toLowerCase()) ||
          item.nama?.toLowerCase().includes(search.toLowerCase())
        );
      });
      setResult(data);
    } else {
      setResult(pemainPag);
    }
  };

  const debouncedSearch = debounce(performSearch, DELAY);

  useEffect(() => {
    fetching(`/api/pemain?page=${currentPage}&perPage=${postsPerPage}`);
  }, []);

  useEffect(() => {
    debouncedSearch();
  }, [pemainPag, search]);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            PLAYERS LIST
          </div>
        </div>
        <div className="">
          <p>Search Player :</p>
          <input
            type="text"
            onChange={(e: any) => setSearch(e.target.value)}
            className="bg-stone-100 rounded-md p-2"
          />
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Logo</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="w-[20%] px-2">Sub Title</div>
          <div className="w-[10%] px-2">Poster</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {result.map((item: pemain, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[10%]">
                <ImageEvent
                  src={item.keyFoto}
                  alt=""
                  width={100}
                  height={100}
                  myClass="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[30%] px-2">
                <Link href={`/dashboard/competition/regional/${item.id}`}>
                  {item.nama}
                </Link>
              </div>
              <div className="w-[20%] px-2">{item.posMain}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/competition/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButton id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <PaginationWithLinks
          page={currentPage}
          pageSize={postsPerPage}
          totalCount={totalPemain}
          pageSizeSelectOptions={{
            pageSizeOptions: [5, 10, 25, 50],
          }}
        />
      </div>
    </div>
  );
};

export default CompetitionPage;
