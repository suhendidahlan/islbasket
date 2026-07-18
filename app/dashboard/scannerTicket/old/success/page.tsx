import React from "react";
import Link from "next/link";

const successScan = () => {
  return (
    <div className="text-center m-10">
      <div className="bg-green-600 text-xl text-white font-bold italic py-4">
        Scan Berhasil.
      </div>
      <p className="text-sm my-4">Silahkan masuk arena pertandingan.</p>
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

export default successScan;
