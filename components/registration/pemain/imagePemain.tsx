"use client";
import { useFormStatus } from "react-dom";
import { clsx } from "clsx";
import Link from "next/link";
import { deleteData } from "@/components/dashboard/teams/actions";
import { resetPemain } from "./actions";
import Image from "next/image";
import { useEffect, useState } from "react";

export const ImagePemain = ({
  src,
  alt,
  width,
  height,
  myClass,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  myClass: string;
}) => {
  const [res, setRes] = useState("/user.jpg");
  useEffect(() => {
    if (src !== "/user.jpg") {
      const fetchImg = async (url: string) => {
        const data = await fetch(url);
        if (data) {
          const response = await data.blob();
          // 3. Buat URL sementara untuk Blob tersebut
          const myUrl = URL.createObjectURL(response);
          setRes(myUrl);
        }
      };
      fetchImg(`/api/image?search=${src}`);
    } else {
      setRes("/user.jpg");
    }
  }, [src]);
  return (
    <Image src={res} alt="" width={width} height={height} className={myClass} />
  );
};

export const DokPemain = ({
  src,
  alt,
  width,
  height,
  myClass,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  myClass: string;
}) => {
  const [res, setRes] = useState("/dokumen.jpg");
  useEffect(() => {
    if (src !== "/dokumen.jpg") {
      const fetchImg = async (url: string) => {
        const data = await fetch(url);
        if (data) {
          const response = await data.blob();
          // 3. Buat URL sementara untuk Blob tersebut
          const myUrl = URL.createObjectURL(response);
          setRes(myUrl);
        }
      };
      fetchImg(`/api/image?search=${src}`);
    } else {
      setRes("/dokumen.jpg");
    }
  }, [src]);
  return (
    <Image src={res} alt="" width={width} height={height} className={myClass} />
  );
};

export const ImagePemainLineUp = ({
  src,
  alt,
  width,
  height,
  myClass,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  myClass: string;
}) => {
  const [res, setRes] = useState("/user.jpg");
  useEffect(() => {
    if (src !== "/user.jpg") {
      const fetchImg = async (url: string) => {
        const data = await fetch(url);
        if (data) {
          const response = await data.blob();
          // 3. Buat URL sementara untuk Blob tersebut
          const myUrl = URL.createObjectURL(response);
          setRes(myUrl);
        }
      };
      fetchImg(`/api/image?search=${src}`);
    } else {
      setRes("/user.jpg");
    }
  }, [src]);
  return (
    <Image
      src={res}
      alt=""
      width={width}
      height={height}
      className={myClass}
      unoptimized
    />
  );
};
