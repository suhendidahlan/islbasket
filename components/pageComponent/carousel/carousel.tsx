import React, { useEffect, useState } from "react";
import Image from "next/image";
import { wait } from "@/lib/loading";

interface ImageCrossFadeProps {
  imgUrl: string;
  width: number;
  height: number;
}

const ImageCrossFade = ({ imgUrl, width, height }: ImageCrossFadeProps) => {
  const [fadeIn, setFadeIn] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [loadedImage, setLoadedImage] = useState<string>(imgUrl);

  useEffect(() => {
    setLoaded(false);
    setFadeIn(true);
  }, [imgUrl]);

  return (
    <div className="absolute w-full bg-black">
      {fadeIn && (
        <Image
          onLoad={() => {
            setLoaded(true);
            wait(1100).then(() => {
              setLoadedImage(imgUrl);
            });
          }}
          alt=""
          src={imgUrl}
          priority
          width={width}
          height={height}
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
          width={width}
          height={height}
          className={`w-full`}
        />
      )}
      {/* <div className="w-full h-full absolute z-10"></div> */}
    </div>
  );
};

export default ImageCrossFade;
