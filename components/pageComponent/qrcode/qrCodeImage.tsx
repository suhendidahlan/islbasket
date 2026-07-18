"use client";
import React from "react";
import QRCode from "@/components/pageComponent/qrcode/qrCode";

const QRCodeImage = ({ data, width }: { data: string; width: number }) => {
  return (
    <div className="">
      <QRCode data={data} width={width} />
    </div>
  );
};

export default QRCodeImage;
