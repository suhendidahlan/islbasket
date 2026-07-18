"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { redirect, useSearchParams } from "next/navigation";
import Image from "next/image";
import { imageDokTrans } from "@prisma/client";
import { TfiClose } from "react-icons/tfi";
import Link from "next/link";
import { ImagePemain } from "@/components/registration/pemain/imagePemain";
import { ImageDok } from "@/components/pageComponent/image/dokumentasi";

const ListTeamPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [gambar, setGambar] = useState<imageDokTrans[]>([]);

  const [akses, setAkses] = useState<boolean>(true);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setGambar(data.gambar);
          setAkses(data.akses);
        });
    };
    fetching(`/api/dokumentasi/myPictures?search=${search}`);
  }, []);

  useEffect(() => {
    if (akses == false) {
      redirect(`/notFound`);
    }
  }, [akses]);

  //view
  const [view, setView] = useState(false);
  const [myView, setMyView] = useState<imageDokTrans>();

  //download
  const [imgDown, setImgDown] = useState("");
  const [res, setRes] = useState("");
  useEffect(() => {
    const fetchImg = async (url: string) => {
      const data = await fetch(url);
      const response = await data.blob();
      // 3. Buat URL sementara untuk Blob tersebut
      const myUrl = URL.createObjectURL(response);
      const link = document.createElement("a");
      link.href = myUrl;
      link.setAttribute("download", `${imgDown}`); // Forces download instead of opening in browser
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setImgDown("");
      setRes("");
      setView(false);
    };
    if (imgDown !== "") {
      fetchImg(`/api/dokumentasi/download?key=${imgDown}`);
    }
  }, [imgDown]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="text-center bg-stone-100 p-2 m-2 mt-10 text-xl mb-5">
        MY PICTURES
      </div>
      <div className="mx-2 grid grid-cols-2 gap-2 my-5">
        {gambar.map((item) => {
          return (
            <div
              className={``}
              key={item.id}
              onClick={() => {
                setMyView(item);
                setView(true);
              }}
            >
              <ImageDok
                src={item.keyGambar}
                alt="gambar"
                width={200}
                height={200}
                myClass="w-[200px] rounded-md"
              />
            </div>
          );
        })}
      </div>
      <div
        className={`${
          view
            ? `top-0 ease-out opacity-100`
            : `left-[-100%] ease-out opacity-0`
        } bg-stone-500/90 fixed w-screen laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="">
          <div className="flex justify-start mx-4 my-10">
            <button
              onClick={() => {
                setView(!view);
              }}
              className="active:bg-blue-200 font-bold text-white rounded-md cursor-pointer"
            >
              <TfiClose size={30} />
            </button>
          </div>
          <div className="my-[180px]">
            <div>
              <div className="">
                <div className="flex justify-center">
                  <ImageDok
                    src={myView?.keyGambar || "/user.jpg"}
                    alt="gambar"
                    width={330}
                    height={330}
                    myClass="w-[100%]"
                  />
                </div>
                <div className="my-4">
                  <p className="my-4 text-white italic text-center text-sm">
                    Click download for original file.
                  </p>
                  <div
                    className="mx-[30%] bg-slate-800 text-white p-2 mx-1 rounded-md text-center"
                    onClick={() => setImgDown(myView?.keyGambar || "")}
                  >
                    Download
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTeamPage;
