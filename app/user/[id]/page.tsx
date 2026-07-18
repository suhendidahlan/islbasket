"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FaRegUserCircle } from "react-icons/fa";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { gambar, User } from "@prisma/client";
import { HiArrowLongRight } from "react-icons/hi2";
import { ImageUsers } from "@/components/pageComponent/image/users";

const UserDashboard = ({ params }: { params: { id: string } }) => {
  const [user, setUser] = useState<User>();
  const role = user ? user.role : "user";
  const [gambar, setGambar] = useState<gambar[]>([]);
  const [goHome, setGoHome] = useState(false);
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        setGambar(data.gambar);
        setGoHome(false);
      });
  };
  useEffect(() => {
    fetching(`/api/user?id=${params.id}`);
  }, []);
  //
  const [pemain, setPemain] = useState<gambar>();
  const [supporter, setSupporter] = useState<gambar>();
  const [referee, setReferee] = useState<gambar>();
  const [volunteer, setVolunteer] = useState<gambar>();
  const [dance, setDance] = useState<gambar>();
  const [dokumentasi, setDokumentasi] = useState<gambar>();
  useEffect(() => {
    if (gambar.length > 0) {
      const pmn = gambar.filter((dt) => dt.title === "pemain");
      setPemain(pmn[0]);
      const sup = gambar.filter((dt) => dt.title === "supporter");
      setSupporter(sup[0]);
      const ref = gambar.filter((dt) => dt.title === "referee");
      setReferee(ref[0]);
      const vol = gambar.filter((dt) => dt.title === "volunteer");
      setVolunteer(vol[0]);
      const dan = gambar.filter((dt) => dt.title === "dance");
      setDance(dan[0]);
      const dok = gambar.filter((dt) => dt.title === "dokumentasi");
      setDokumentasi(dok[0]);
    }
  }, [gambar]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="text-center mt-8 mb-10">
        <div className="flex justify-center items-center">
          <div className="text-2xl font-bold my-2 mx-1">ID Acount</div>
          <div className="bg-slate-200 p-1 rounded-md text-xs italic mx-1 text-slate-700">
            {role}
          </div>
        </div>
        <div className="flex w-full justify-center my-2">
          {user?.image ? (
            <ImageUsers
              src={user.keyImage}
              width={100}
              height={100}
              alt="image-user"
              myClass="rounded-xl"
            />
          ) : (
            <FaRegUserCircle size={40} />
          )}
        </div>
        {/* <div className="flex justify-around items-center">
          <div className="border-r m-2 px-8">
            <p className="text-sm text-slate-600 italic">Poin :</p>
            <p className="text-md font-bold">{user?.poin}</p>
          </div>
          <div className="m-2 px-4">
            <p className="text-sm text-slate-600 italic">Discount :</p>
            <p className="text-2xl font-bold">{user?.diskon} %</p>
          </div>
          <div className="border-l m-2 px-8">
            <p className="text-sm text-slate-600 italic">Credit :</p>
            <p className="text-md font-bold">{rupiah.format(user?.kredit)}</p>
          </div>
        </div> */}
        <div className="m-1">
          <p className="text-sm italic text-slate-600">Name :</p>
          <p className="text-md font-bold">{user?.name}</p>
        </div>
        <div className="m-1">
          <p className="text-sm italic text-slate-600">Email :</p>
          <p className="text-sm font-bold underline">{user?.email}</p>
        </div>
        <div className="m-1">
          <p className="text-sm italic text-slate-600">No Telp/ WA :</p>
          <p className="text-sm font-bold underline">{user?.telp}</p>
        </div>
        <div className="m-1">
          <p className="text-sm italic text-slate-600">Alamat :</p>
          <p className="text-sm font-bold underline">{user?.alamat}</p>
        </div>

        <div className="my-10">
          <Link
            href={`/user/edit/${user?.id}`}
            className="text-sm bg-slate-300 rounded-md p-2 active:bg-blue-200"
          >
            Edit
          </Link>
        </div>
      </div>
      <div className="my-8">
        <Link
          href={`/`}
          onClick={() => setGoHome(true)}
          className={`flex justify-center items-center mx-10 p-1 ${goHome ? `bg-slate-100` : `bg-stone-100`}`}
        >
          <button className="">
            {goHome ? `Going Home...` : `Go To Home`}
          </button>
          <HiArrowLongRight
            size={25}
            className={`${goHome ? `translate-x-full duration-300 ease-out` : ``}`}
          />
        </Link>
      </div>
      <div className="laptop:grid laptop:grid-cols-6 laptop:gap-2">
        <div
          className={`flex justify-center text-center my-4 ${pemain ? `` : `hidden`}`}
        >
          <Link href={`/registration/pemain?idUser=${params.id}`}>
            <Image
              src={pemain?.image || "/kosong.png"}
              alt="poster"
              width={100}
              height={100}
              className="w-[200px] rounded-lg"
            />
            <p className="font-bold my-1 active:bg-blue-200">
              PLAYER / OFFICIAL
            </p>
          </Link>
        </div>
        <div
          className={`flex justify-center text-center my-4 ${supporter ? `` : `hidden`}`}
        >
          <Link href={`/registration/supporter/pemain?idUser=${params.id}`}>
            <Image
              src={supporter?.image || "/kosong.png"}
              alt="poster"
              width={100}
              height={100}
              className="w-[200px] rounded-lg"
            />
            <p className="font-bold my-1 active:bg-blue-200">SUPPORTER CREW</p>
          </Link>
        </div>
        <div
          className={`flex justify-center text-center my-4 ${dance ? `` : `hidden`}`}
        >
          <Link href={`/registration/dance/pemain?idUser=${params.id}`}>
            <Image
              src={dance?.image || "/kosong.png"}
              alt="poster"
              width={100}
              height={100}
              className="w-[200px] rounded-lg"
            />
            <p className="font-bold my-1 active:bg-blue-200">DANCE SQUAD</p>
          </Link>
        </div>
        <div
          className={`flex justify-center text-center my-4 ${referee ? `` : `hidden`}`}
        >
          <Link href={`/registration/referee/pemain?idUser=${params.id}`}>
            <Image
              src={referee?.image || "/kosong.png"}
              alt="poster"
              width={100}
              height={100}
              className="w-[200px] rounded-lg"
            />
            <p className="font-bold my-1 active:bg-blue-200">REFEREE</p>
          </Link>
        </div>
        <div
          className={`flex justify-center text-center my-4 ${volunteer ? `` : `hidden`}`}
        >
          <Link href={`/registration/volunteer/pemain?idUser=${params.id}`}>
            <Image
              src={volunteer?.image || "/kosong.png"}
              alt="poster"
              width={100}
              height={100}
              className="w-[200px] rounded-lg"
            />
            <p className="font-bold my-1 active:bg-blue-200">VOLUNTEER</p>
          </Link>
        </div>
        <div
          className={`flex justify-center text-center my-4 ${dokumentasi ? `` : `hidden`}`}
        >
          <Link href={`/registration/dokumentasi/pemain?idUser=${params.id}`}>
            <Image
              src={dokumentasi?.image || "/kosong.png"}
              alt="poster"
              width={100}
              height={100}
              className="w-[200px] rounded-lg"
            />
            <p className="font-bold my-1 active:bg-blue-200">DOKUMENTASI</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
