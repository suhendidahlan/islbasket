"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { artikel, transaksi, User } from "@prisma/client";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import { DeleteButtonTransaksi } from "@/components/dashboard/transaksi/button";
import { useRouter } from "next/navigation";
import { DeleteButtonArtikel } from "@/components/dashboard/artikel/button";
import { BiEditAlt } from "react-icons/bi";

export const dynamic = "force-dynamic";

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
  const [totalArtikel, setTotalArtikel] = useState<number>(0);
  const [artikelPag, setArtikelPag] = useState<artikel[]>([]);

  const [artikel, setArtikel] = useState<artikel[]>([]);
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<artikel[]>([]);
  const { debounce } = useDebounce();

  const fetching = async () => {
    await fetch(
      `/api/dashboard/artikel?page=${currentPage}&perPage=${postsPerPage}`
    )
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        setAkses(data.akses);
        setArtikel(data.artikel);
        setArtikelPag(data.artikelPag);
        setTotalArtikel(data.totalArtikel);
      });
  };

  const performSearch = () => {
    if (search !== "") {
      const data = artikel.filter((item) => {
        return (
          item.title?.toLowerCase().includes(search.toLowerCase()) ||
          item.penulis?.toLowerCase().includes(search.toLowerCase())
        );
      });
      setResult(data);
    } else {
      setResult(artikelPag);
    }
  };

  const debouncedSearch = debounce(performSearch, DELAY);

  useEffect(() => {
    fetching();
  }, []);

  useEffect(() => {
    debouncedSearch();
  }, [artikelPag, search]);

  return (
    <div className="">
      <ScrollToTop />
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            ARTICLES LIST
          </div>
          <Link
            href={`/dashboard/artikel/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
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
          <div className="w-[10%]">Logo</div>
          <div className="w-[30%] px-2">Title</div>
          <div className="w-[20%] px-2">Sub Title</div>
          <div className="w-[10%] px-2">Poster</div>
          <div className="flex items-center justify-between w-[20%] px-2">
            Action
          </div>
        </div>
        <div className="my-4">
          {result.map((item: artikel, no: any) => (
            <div
              className="flex border-b mx-4 text-sm items-center p-1 w-full"
              key={item.id}
            >
              <div className="w-[10%] px-2 laptop:px-4">{no + 1} .</div>
              <div className="w-[10%]">
                <Image
                  src={item.gambar}
                  alt=""
                  width={100}
                  height={100}
                  className="rounded-t-md w-[50px] h-full"
                />
              </div>
              <div className="w-[30%] px-2">
                <Link href={`/dashboard//regional/${item.id}`}>
                  {item.title}
                </Link>
              </div>
              <div className="w-[20%] px-2">{item.subTitle}</div>
              <div className="w-[20%] px-2">{item.penulis}</div>
              <div className="w-[20%] px-2">{item.tema}</div>
              <div className="flex items-center justify-between w-[20%] px-2">
                <Link
                  href={`/dashboard/artikel/edit/${item.id}`}
                  className="w-full hover:opacity-50 mx-1 p-1"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonArtikel id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8">
        <PaginationWithLinks
          page={currentPage}
          pageSize={postsPerPage}
          totalCount={totalArtikel}
          pageSizeSelectOptions={{
            pageSizeOptions: [5, 10, 25, 50],
          }}
        />
      </div>
    </div>
  );
};

export default CompetitionPage;
