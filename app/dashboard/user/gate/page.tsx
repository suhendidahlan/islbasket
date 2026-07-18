"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { pemain, User } from "@prisma/client";
import { DeleteButton } from "@/components/dashboard/competition/button";
import { BiEditAlt } from "react-icons/bi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import { DeleteButtonUser } from "@/components/user/button";
import { useRouter } from "next/navigation";
import { ImageUsers } from "@/components/pageComponent/image/users";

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
      `/api/dashboard/user/gate?page=${currentPage}&perPage=${postsPerPage}`,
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
            TICKET GATE KILLER LIST
          </div>
        </div>
        <div className="text-center my-3">
          <p className="text-sm">Search by Name / Email :</p>
          <input
            type="text"
            onChange={(e: any) => setSearch(e.target.value)}
            className="bg-stone-100 rounded-md p-2"
          />
        </div>
        <div className="flex even:bg-stone-100 mx-4 text-sm items-center py-2 font-bold">
          <div className="w-[10%] px-2 laptop:px-4">No</div>
          <div className="hidden laptop:w-[10%] laptop:block">Foto</div>
          <div className="hidden laptop:w-[30%] laptop:px-2 laptop:block">
            Nama
          </div>
          <div className="w-[60%] laptop:w-[20%] px-2">Email</div>
          <div className="hidden laptop:w-[20%] laptop:px-2 laptop:block">
            Role
          </div>
          <div className="flex items-center justify-between w-[30%] laptop:w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {result.map((item: User, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="hidden laptop:w-[10%] laptop:block">
                <ImageUsers
                  src={item.keyImage}
                  alt=""
                  width={100}
                  height={100}
                  myClass="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="hidden laptop:w-[30%] laptop:px-2 laptop:block">
                {item.name}
              </div>
              <div className="w-[60%] text-xs laptop:text-sm laptop:w-[20%] px-2">
                {item.email}
              </div>
              <div className="hidden laptop:w-[20%] laptop:px-2 laptop:block">
                {item.role}
              </div>
              <div className="flex items-center justify-between w-[30%] laptop:w-[20%] px-2">
                <Link
                  href={`/dashboard/user/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonUser id={item.id} />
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
