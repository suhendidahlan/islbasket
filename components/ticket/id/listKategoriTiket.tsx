"use client";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { kategoriTiket } from "@prisma/client";
import React, { useEffect, useState } from "react";
import { CiCirclePlus } from "react-icons/ci";

const ListKategoriTiket = ({ item }: { item: kategoriTiket }) => {
  const [status, setStatus] = useState<string>("");
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setStatus(data.stat);
      });
  };
  useEffect(() => {
    fetching(`/api/tickets/seat/status?idKategori=${item.id}`);
  }, []);
  return (
    <div className="">
      {status === "habis" ? (
        <div className="m-1 w-full flex justify-between">
          <div className="font-bold">{item.title}</div>
          <div className="font-bold">(Sold Out)</div>
          <div className="font-bold">{rupiah.format(item.harga)}</div>
        </div>
      ) : (
        <option>
          <div className="m-1 w-full flex justify-between">
            <div className="">
              <CiCirclePlus size={20} className="opacity-50" />
            </div>
            <div className="font-bold">{item.title}</div>
            <div className="">{rupiah.format(item.harga)}</div>
          </div>
        </option>
      )}
    </div>
  );
};

export default ListKategoriTiket;
