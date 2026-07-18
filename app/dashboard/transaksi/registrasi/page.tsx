"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { pemain, transaksi } from "@prisma/client";
import { DeleteButton } from "@/components/dashboard/competition/button";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import { DeleteButtonTransaksi } from "@/components/dashboard/transaksi/button";

const DELAY = 2000;

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}

const CompetitionPage = ({ searchParams }: HomeProps) => {
  const currentPage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "10");
  const [totalTransaksi, setTotalTransaksi] = useState<number>(0);
  const [transaksiPag, setTransaksiPag] = useState<transaksi[]>([]);

  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<transaksi[]>([]);
  const { debounce } = useDebounce();

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setTransaksi(data.transaksi);
        setTransaksiPag(data.transaksiPag);
        setTotalTransaksi(data.totalTransaksi);
      });
  };

  const performSearch = () => {
    if (search !== "") {
      const data = transaksi.filter((item) => {
        return (
          item.idTransaksi?.toLowerCase().includes(search.toLowerCase()) ||
          item.nama?.toLowerCase().includes(search.toLowerCase())
        );
      });
      setResult(data);
    } else {
      setResult(transaksiPag);
    }
  };

  const debouncedSearch = debounce(performSearch, DELAY);

  useEffect(() => {
    fetching(
      `/api/dashboard/transaksi/registrasi?page=${currentPage}&perPage=${postsPerPage}`
    );
  }, []);

  useEffect(() => {
    debouncedSearch();
  }, [transaksiPag, search]);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            TRANSACTIONS LIST
          </div>
        </div>
        <div className="">
          <p>Search by ID / Name :</p>
          <input
            type="text"
            onChange={(e: any) => setSearch(e.target.value)}
            className="bg-stone-100 rounded-md p-2"
          />
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 w-full font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="w-[10%]">Items</div>
          <div className="w-[30%] px-2">Price</div>
          <div className="w-[20%] px-2">Name</div>
          <div className="w-[10%] px-2">Status</div>
          <div className="w-[10%] px-2">Pelunas</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {result.map((item: transaksi, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[30%] px-2">
                <Link href={`/dashboard/competition/regional/${item.id}`}>
                  {item.namaProduk}
                </Link>
              </div>
              <div className="w-[20%] px-2">{item.total}</div>
              <div className="w-[20%] px-2">{item.nama}</div>
              <div className="w-[20%] px-2">{item.statusBayar}</div>
              <div className="w-[20%] px-2">{item.pelunas}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <DeleteButtonTransaksi id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <PaginationWithLinks
          page={currentPage}
          pageSize={postsPerPage}
          totalCount={totalTransaksi}
          pageSizeSelectOptions={{
            pageSizeOptions: [5, 10, 25, 50],
          }}
        />
      </div>
    </div>
  );
};

export default CompetitionPage;
