"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { rupiah } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { useSearchParams } from "next/navigation";
import { kategoriProdukSmt, produkSmt } from "@prisma/client";
import FilterProdukSmt from "@/components/produkSmt/filter";

const ShopPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [produk, setProduk] = useState<produkSmt[]>([]);
  const [kategori, setKategori] = useState<kategoriProdukSmt[]>([]);
  const [judul, setJudul] = useState("");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role = user ? user.role : "user";
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setProduk(data.produk);
        setKategori(data.kategori);
        setJudul(data.judul);
      });
  };
  useEffect(() => {
    fetching(`/api/produkSmt/filter?search=${search}`);
  }, [search]);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="px-8 py-2 text-xl font-bold mt-4">{judul}</div>
      <FilterProdukSmt kategori={kategori} />
      <div className="container grid grid-cols-2 tablet:grid-cols-3 laptop:grid-cols-4 max-w-full my-4">
        {produk?.map((data) => (
          <div className="m-0.5 block text-center rounded-md" key={data.id}>
            <div className="p-2 flex justify-center">
              {data.status === "sold out" ? (
                <div>
                  <div className="bg-slate-700 text-white text-xs rounded-lg p-1.5 italic absolute">
                    sold out
                  </div>
                  <div>
                    <Image
                      className="rounded-md opacity-50 grayscale tablet:w-[300px] laptop:w-[400px]"
                      src={data.image1}
                      alt={data.title}
                      width={160}
                      height={200}
                    />
                  </div>
                </div>
              ) : (
                <div>
                  {data.discLabel === "no" ? (
                    <div>
                      <Link href={`/produkSmt/${data.id}`}>
                        <Image
                          className="rounded-md tablet:w-[300px] laptop:w-[400px]"
                          src={data.image1}
                          alt={data.title}
                          width={160}
                          height={200}
                        />
                      </Link>
                    </div>
                  ) : (
                    <div>
                      <div className="bg-green-700 text-white text-xs rounded-lg absolute p-1.5 italic">
                        {data.discLabel}
                      </div>
                      <Link href={`/produkSmt/${data.id}`}>
                        <Image
                          className="rounded-md tablet:w-[300px] laptop:w-[400px]"
                          src={data.image1}
                          alt={data.title}
                          width={160}
                          height={200}
                        />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="py-1 px-2 text-[13px] font-bold active:bg-blue-200">
              {data.status === "sold out" ? (
                <div>{data.title}</div>
              ) : (
                <Link href={`/produkSmt/${data.id}`}>{data.title}</Link>
              )}
            </div>
            {data.hargaDisc > 0 ? (
              <div className="flex justify-around items-center mb-4 py-0.5 px-2">
                <div
                  className="text-xs font-light"
                  style={{ textDecoration: "line-through" }}
                >
                  {rupiah.format(data.hargaDisc)}
                </div>
                <div className="text-sm font-normal">
                  {rupiah.format(data.harga)}
                </div>
              </div>
            ) : (
              <div className="mb-4 py-0.5 px-2 text-sm font-normal">
                {rupiah.format(data.harga)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopPage;
