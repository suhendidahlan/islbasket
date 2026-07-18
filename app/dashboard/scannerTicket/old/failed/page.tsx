import React from "react";
import Link from "next/link";

const failedScan = () => {
  return (
    <div className="text-center m-10">
      <div className="bg-red-600 text-xl text-white font-bold italic py-4">
        Scan Gagal.
      </div>
      <p className="text-sm my-4">Periksa status ticket.</p>
      <div className="underline">
        <Link
          href={`/dashboard/scannerTicket/old`}
          className="text-sm font-bold"
        >
          {" "}
          &lt;&lt; Back to Scan
        </Link>
      </div>
    </div>
  );
};

export default failedScan;
