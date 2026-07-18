"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { gambar } from "@prisma/client";

const SponsorFooterList = () => {
  const [title, setTitle] = useState<gambar[]>([]);
  const [sponsorA, setSponsorA] = useState<gambar[]>([]);
  const [sponsorB, setSponsorB] = useState<gambar[]>([]);
  const [sponsorC, setSponsorC] = useState<gambar[]>([]);
  const [supportedA, setSupportedA] = useState<gambar[]>([]);
  const [supportedB, setSupportedB] = useState<gambar[]>([]);
  const [supportedC, setSupportedC] = useState<gambar[]>([]);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setTitle(data.title);
        setSponsorA(data.sponsorA);
        setSponsorB(data.sponsorB);
        setSponsorC(data.sponsorC);
        setSupportedA(data.supportedA);
        setSupportedB(data.supportedB);
        setSupportedC(data.supportedC);
      });
  };

  useEffect(() => {
    fetching(`/api/picture/sponsor`);
  }, []);

  return (
    <div className="flex justify-center px-4">
      <div className="">
        <div className="mb-8">
          <p
            className={
              title.length >= 1 ? `text-center text-sm mb-2` : `hidden`
            }
          >
            Title :
          </p>
          <div className="">
            {title.map((item: gambar) => (
              <div className="flex justify-center" key={item.id}>
                <Image
                  src={item.image}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[100px]"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mb-8">
          <p
            className={
              sponsorA.length >= 1 ||
              sponsorB.length >= 1 ||
              sponsorC.length >= 1
                ? `text-center text-sm mb-2`
                : `hidden`
            }
          >
            Sponsored by :
          </p>
          <div className="flex justify-center items-center my-2">
            {sponsorA.map((item: gambar) => (
              <div className="" key={item.id}>
                <Image
                  src={item.image}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[100px] mx-2"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center my-2">
            {sponsorB.map((item: gambar) => (
              <div className="" key={item.id}>
                <Image
                  src={item.image}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[60px] mx-2"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center my-2">
            {sponsorC.map((item: gambar) => (
              <div className="" key={item.id}>
                <Image
                  src={item.image}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[60px] mx-2"
                />
              </div>
            ))}
          </div>
        </div>
        <div
          className={
            supportedA.length >= 1 || supportedB.length >= 1 ? `my-4` : `hidden`
          }
        >
          <p className="text-center text-sm mb-2">Supported by :</p>
          <div className="flex justify-center items-center my-2">
            {supportedA.map((item: gambar) => (
              <div className="" key={item.id}>
                <Image
                  src={item.image}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[30px] mx-2"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center my-2">
            {supportedB.map((item: gambar) => (
              <div className="" key={item.id}>
                <Image
                  src={item.image}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[30px] mx-2"
                />
              </div>
            ))}
          </div>
        </div>
        <div className={supportedC.length >= 1 ? `my-4` : `hidden`}>
          <p className="text-center text-sm mb-2">Thanks to :</p>
          <div className="flex justify-center items-center my-2">
            {supportedC.map((item: gambar) => (
              <div className="" key={item.id}>
                <Image
                  src={item.image}
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-[30px] mx-2"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SponsorFooterList;
