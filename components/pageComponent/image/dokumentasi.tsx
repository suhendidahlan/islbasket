"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export const ImageDok = ({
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
      fetchImg(`/api/image/dokumentasi?search=${src}`);
    } else {
      setRes("/user.jpg");
    }
  }, [src]);
  return (
    <Image
      src={res}
      alt={alt}
      width={width}
      height={height}
      className={myClass}
    />
  );
};

export const DocDok = ({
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
      fetchImg(`/api/image/dokumentasi?search=${src}`);
    } else {
      setRes("/dokumen.jpg");
    }
  }, [src]);
  return (
    <Image
      src={res}
      alt={alt}
      width={width}
      height={height}
      className={myClass}
    />
  );
};

export const ImageDokUnOp = ({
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
      fetchImg(`/api/image/dokumentasi?search=${src}`);
    } else {
      setRes("/user.jpg");
    }
  }, [src]);
  return (
    <Image
      src={res}
      alt={alt}
      width={width}
      height={height}
      className={myClass}
      unoptimized
    />
  );
};
