"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { pemain, transaksi, User } from "@prisma/client";
import { DeleteButton } from "@/components/dashboard/competition/button";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import { DeleteButtonTransaksi } from "@/components/dashboard/transaksi/button";
import { useRouter } from "next/navigation";
import CountPelunas from "@/components/dashboard/ticket/statistik/countPelunas";

const DELAY = 2000;

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}

const CompetitionPage = ({ searchParams }: HomeProps) => {
  const params = useRouter();
  const [user, setUser] = useState<User>();
  const [akses, setAkses] = useState<boolean>(true);

  if (akses == false) {
    params.push("/notFound");
  }

  const currentPage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "10");
  const [totalUser, setTotalUser] = useState<number>(0);
  const [userPag, setUserPag] = useState<User[]>([]);

  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<User[]>([]);
  const { debounce } = useDebounce();

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        setAkses(data.akses);
        setUsers(data.users);
        setUserPag(data.userPag);
        setTotalUser(data.totalUser);
      });
  };

  const performSearch = () => {
    if (search !== "") {
      const data = users.filter((item) => {
        return (
          item.name?.toLowerCase().includes(search.toLowerCase()) ||
          item.email?.toLowerCase().includes(search.toLowerCase()) ||
          item.role?.toLowerCase().includes(search.toLowerCase())
        );
      });
      setResult(data);
    } else {
      setResult(userPag);
    }
  };

  const debouncedSearch = debounce(performSearch, DELAY);

  useEffect(() => {
    fetching(
      `/api/dashboard/user/pelunas?page=${currentPage}&perPage=${postsPerPage}`
    );
  }, []);

  useEffect(() => {
    debouncedSearch();
  }, [userPag, search]);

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
          <div className="w-[30%]">Name</div>
          <div className="w-[30%]">Email</div>
          <div className="w-[30%] px-2">Total Scan / Total Uang Masuk</div>
        </div>
        <div className="my-4">
          {result.map((item: User, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[30%] px-2">{item.name}</div>
              <div className="w-[30%] px-2">{item.email}</div>

              <div className="w-[30%] px-2">
                <CountPelunas data={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <PaginationWithLinks
          page={currentPage}
          pageSize={postsPerPage}
          totalCount={totalUser}
          pageSizeSelectOptions={{
            pageSizeOptions: [5, 10, 25, 50],
          }}
        />
      </div>
    </div>
  );
};

export default CompetitionPage;
