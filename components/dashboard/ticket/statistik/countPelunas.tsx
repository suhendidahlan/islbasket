"use client";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { transaksi, User } from "@prisma/client";
import React, { useEffect, useState } from "react";

const CountPelunas = ({ data }: { data: User }) => {
  const [listTransaksi, setListTransaksi] = useState<transaksi[]>([]);

  const totalHarga = listTransaksi.reduce((accumulator, item) => {
    return accumulator + item.total;
  }, 0);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setListTransaksi(data.listTransaksi);
      });
  };

  useEffect(() => {
    fetching(`/api/tickets/pelunas/count?email=${data.email}`);
  }, []);
  return (
    <div className="flex">
      <div className="">{listTransaksi.length}</div>
      <div className="mx-1">/</div>
      <div className="font-bold">{rupiah.format(totalHarga)}</div>
    </div>
  );
};

export default CountPelunas;
