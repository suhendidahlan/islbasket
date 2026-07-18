"use client";
import React, { useState, useEffect } from "react";
import { wait } from "@/lib/loading";
import { gambar } from "@prisma/client";
import ImageCrossFade from "./carousel";
// const img = [
//   {
//     id: 1,
//     image: "/slide1.png",
//   },
//   {
//     id: 2,
//     image: "/slide2.png",
//   },
//   {
//     id: 3,
//     image: "/slide3.png",
//   },
// ];
// const foto = img.map((item: any) => {
//   return item.image;
// });

export default function CrossFadeImage({ gambar }: { gambar: gambar[] }) {
  const [image, setImage] = useState<number>(0);
  const list = gambar.map((item: gambar) => {
    return item.image;
  });
  const images = list;

  useEffect(() => {
    wait(4000).then(() => {
      setImage((image + 1) % list.length);
    });
  }, [image]);

  return <ImageCrossFade imgUrl={images[image]} width={1728} height={864} />;
}
