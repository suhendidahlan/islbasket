"use client";
import React, { useState, useEffect } from "react";
import { wait } from "@/lib/loading";
import ImageCrossFade from "../pageComponent/carousel/carousel";

export default function HomeCrossFade() {
  const [image, setImage] = useState<number>(0);

  const images = [
    "/SBC.2025-164.jpg",
    "/SBC.2025-002.jpg",
    "/SBC.2025-199.jpg",
  ];

  useEffect(() => {
    wait(4000).then(() => {
      setImage((image + 1) % 3);
    });
  }, [image]);

  return <ImageCrossFade imgUrl={images[image]} width={1728} height={864} />;
}
