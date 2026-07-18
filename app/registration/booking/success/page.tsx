"use client";
import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { HiArrowLongRight } from "react-icons/hi2";

const CallbackRegisPage = () => {
  const search = useSearchParams();
  const transactionStatus = search.get("status");
  const [goHome, setGoHome] = useState(false);

  return (
    <div className="text-center my-48 mx-4">
      <div className="">
        <div className="text-md text-green-500 italic">
          Form registrasi berhasil terkirim.
        </div>
        <p className="text-sm my-4">
          Silahkan tunggu konfirmasi selanjutnya dari panitia penyelenggara.
        </p>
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
    </div>
  );
};

export default CallbackRegisPage;
