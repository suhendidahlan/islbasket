"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { aboutus, boardCommittee, User } from "@prisma/client";
import { DeleteButtonAbout } from "@/components/dashboard/about/button";
import { BiEditAlt } from "react-icons/bi";

const AboutUsPage = () => {
  const [about, setAbout] = useState<aboutus[]>([]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setAbout(data.about);
        });
    };
    fetching(`/api/about`);
  }, []);

  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold text-[18px] laptop:text-[22px]">
            ABOUT US
          </div>
          <Link
            href={`/dashboard/about/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="m-4">
          {about.map((item: aboutus) => (
            <div className="my-4" key={item.id}>
              <h2 className="font-bold mb-2 bg-stone-100 px-2 py-3">
                {item.title}
              </h2>
              <div className="text-sm text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
              <div className="flex items-center justify-between my-3">
                <Link
                  href={`/dashboard/about/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1 flex justify-center"
                >
                  <BiEditAlt size={20} className="text-stone-500" />
                </Link>
                <DeleteButtonAbout id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
