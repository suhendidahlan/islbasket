"use client";
import React, { useState, useEffect } from "react";
import { wait } from "@/lib/loading";
import { gambar } from "@prisma/client";
import ImageCrossFade from "./carousel";
import Image from "next/image";

interface ImageCrossFadeProps {
  imgUrl: string;
  width: number;
  height: number;
}

export default function CrossFadeImage({ gambar }: { gambar: gambar[] }) {
  const [myImg, setMyImg] = useState("");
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

  useEffect(() => {
    if (image != 0) {
      setMyImg(images[image]);
    }
  }, [image]);

  //
  const [fadeIn, setFadeIn] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [loadedImage, setLoadedImage] = useState<string>(myImg);

  useEffect(() => {
    setLoaded(false);
    setFadeIn(true);
  }, [myImg]);

  return (
    <div className="absolute w-full bg-black">
      {fadeIn && (
        <Image
          onLoad={() => {
            setLoaded(true);
            wait(1100).then(() => {
              setLoadedImage(myImg);
            });
          }}
          alt=""
          src={myImg}
          priority
          width={1728}
          height={864}
          className={`w-full absolute z-10 transition-opacity duration-1000 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      {loadedImage && (
        <Image
          onLoad={() => {
            setFadeIn(false);
          }}
          alt=""
          src={loadedImage}
          priority
          width={1728}
          height={864}
          className={`w-full`}
        />
      )}
      {/* <div className="w-full h-full absolute z-10"></div> */}
    </div>
  );
}
