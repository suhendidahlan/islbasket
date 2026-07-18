"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { tanggal } from "@/components/pageComponent/intl/intl";
import { artikel, User } from "@prisma/client";

const NewsPageSingle = ({ params }: { params: { id: string } }) => {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;

  const [data, setData] = useState<artikel>();
  const now = new Date();

  const fetching = async () => {
    await fetch(`/api/artikel/single?search=${params.id}`)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSession(data.session);
        setData(data.artikel);
      });
  };

  useEffect(() => {
    fetching();
  }, []);

  return (
    <div className="bg-stone-100">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="p-4 laptop:flex laptop:justify-center laptop:mb-10">
        <div className="laptop:w-3/4">
          <div className="font-bold text-xl my-4">NEWS EVENT</div>
          <div className="flex justify-center rounded-xl overflow-hidden">
            <Image
              src={data?.gambar || "/user.jpg"}
              alt=""
              width={700}
              height={700}
              className="laptop:w-[700px] laptop:rounded-xl hover:grayscale cursor-pointer"
            />
          </div>
          <div className="p-4">
            <div className="font-bold text-[20px]/6">{data?.title}</div>
            <p className="text-xs my-2 text-slate-400">
              {tanggal.format(new Date(data?.createdAt || now))}
            </p>
            <p className="text-xs my-2 text-slate-400">
              Penulis : {data?.penulis}
            </p>
            <p
              dangerouslySetInnerHTML={{ __html: data?.isi || "" }}
              className="text-sm text-justify"
            ></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPageSingle;
