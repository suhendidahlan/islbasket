"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Page = () => {
  const router = useRouter();
  return (
    <div className="">
      <button onClick={() => router.push(`/router?searh=suhendi`)}>Push</button>
    </div>
  );
};

export default Page;
