"use client";
import type { hariKe, kategoriRegional, kompetisi } from "@prisma/client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { CgOptions } from "react-icons/cg";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";
import { FiArrowLeft } from "react-icons/fi";
import Image from "next/image";

interface Props {
  regional: kategoriRegional;
}

const FilterMatches = ({ regional }: Props) => {
  const [klik, setKlik] = useState(false);
  const [klikHari, setKlikHari] = useState(false);

  const [klikCom, setKlikCom] = useState(false);
  const [klikReg, setKlikReg] = useState(false);

  const [comp, setCom] = useState([]);
  const [reg, setReg] = useState([]);
  const [day, setDay] = useState([]);

  const [pilihReg, setPilihReg] = useState<kategoriRegional[]>([]);

  const handlePilihCom = (id: string) => {
    const regList = reg.filter((item: kategoriRegional) => {
      return item.idKompetisi.includes(id);
    });
    setPilihReg(regList);
    setKlikCom(!klikCom);
    setKlikReg(!klikReg);
  };

  useEffect(() => {
    fetch(`/api/competition`, { cache: "no-store" })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setCom(data.comp);
        setReg(data.reg);
      });
    fetch(`/api/competition/hari?search=${regional.id}`, { cache: "no-store" })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setDay(data.days);
      });
  }, []);
  return (
    <div className="">
      <div className="flex px-4 py-2 justify-around items-center mt-4 cursor-pointer">
        <div
          onClick={() => setKlik(!klik)}
          className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
        >
          <div className="tracking-wider font-bold">Filter</div>
          <CgOptions className="" size={20} />
        </div>
        <div
          onClick={() => setKlikHari(!klikHari)}
          className="border border-slate-300 rounded-md px-3 py-2"
        >
          <RiCalendarScheduleLine className="" size={20} />
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } bg-stone-500/80 fixed w-screen laptop:w-[80%] h-full z-50 duration-300 delay-300`}
      >
        <div className="bg-white rounded-xl h-full p-4">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlikReg(false);
                setKlikCom(!klikCom);
              }}
            >
              {klikCom ? <FiArrowLeft size={20} /> : <></>}
            </button>
            <button
              onClick={() => {
                setKlik(!klik);
                setKlikCom(false);
                setKlikReg(false);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4 mx-4">
            <p className="font-bold text-xl">Filter Matches</p>
            <p className="text-xs mt-2">
              Choose {klikCom ? `Regional` : `Competition`} :
            </p>
            <div
              className={`my-2 mx-6 ${
                klikCom ? `-left-[100%] ease-in` : `left-5 ease-out`
              } duration-100 delay-100 absolute`}
            >
              <div className="my-2">
                {comp.map((item: kompetisi) => (
                  <div className="my-4 border-b w-full" key={item.id}>
                    <option
                      value={item.id}
                      onClick={(id: any) => handlePilihCom(id.target.value)}
                      className="flex items-center"
                    >
                      {/* <Image
                        src={item.logo}
                        alt="logo"
                        width={20}
                        height={20}
                        className="mr-3 cursor pointer"
                      /> */}
                      {item.title}
                    </option>
                  </div>
                ))}
              </div>
            </div>
            <div
              className={`my-2 mx-6 ${
                klikReg ? `left-5 ease-in` : `-left-[100%] ease-out`
              } duration-100 delay-100 absolute`}
            >
              <div className="my-2">
                {pilihReg.map((item: kategoriRegional) => (
                  <div
                    className="my-4 border-b"
                    key={item.id}
                    onClick={() => setKlik(false)}
                  >
                    <Link href={`/matches/pertandingan/filter/${item.id}`}>
                      {item.title}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${
          klikHari ? `top-0 ease-out` : `-top-[100%] hidden ease-out`
        } bg-stone-500/80 fixed w-screen laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-28 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-end">
            <button
              onClick={() => {
                setKlikHari(!klikHari);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
            </button>
          </div>
          <div className="mt-4 mx-4">
            <p className="font-bold text-xl">Filter Days</p>
            <p className="text-xs mt-2">Choose Days of Matches :</p>
            <div>
              <div className="my-2">
                {day.map((item: hariKe) => (
                  <div
                    className="my-4 border-b w-full"
                    key={item.id}
                    onClick={() => setKlikHari(false)}
                  >
                    <Link href={`/matches/pertandingan/filterDays/${item.id}`}>
                      {item.title}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterMatches;
