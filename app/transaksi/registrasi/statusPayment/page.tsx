"use client";
import React, { useEffect, useState } from "react";
import { auth } from "@/auth";
import { redirect, useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/pageComponent/navbar/page";

const SuccessTransaction = () => {
  const search = useSearchParams();
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role = user ? user.role : "user";

  const orderId = search.get("order_id");
  const statusCode = search.get("status_code");
  const transactionStatus = search.get("transaction_status");

  const [updateStatus, setUpdateStatus] = useState(statusCode);
  const [res, setRes] = useState("");

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setUpdateStatus(data.updateStatus);
          setRes(data.res);
        });
    };
    fetching(
      `/api/registration/gateway/payment?search=${orderId}&status=${transactionStatus}&code=${statusCode}`,
    );
  }, []);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="text-center m-10">
        {res === "success" && (
          <div className="">
            <div className="text-md text-green-500 italic">
              Transaksi Berhasil.
            </div>
            <p className="text-sm my-4">
              Silahkan Cek Daftar Riwayat Transaksi anda.
            </p>
            <div className="underline">
              <Link
                href={`/transaksi/registrasi`}
                className="text-sm font-bold"
              >
                {" "}
                &lt;&lt; Go To Transaksi
              </Link>
            </div>
          </div>
        )}
        {res === "fail" && (
          <div className="">
            <div className="text-md text-red-500 italic">Transaksi Gagal.</div>
            <p className="text-sm my-4">
              Silahkan Cek Daftar Riwayat Transaksi anda.
            </p>
            <div className="underline">
              <Link
                href={`/transaksi/registrasi`}
                className="text-sm font-bold"
              >
                {" "}
                &lt;&lt; Go To Transaksi
              </Link>
            </div>
          </div>
        )}
        {res === "" && (
          <div className="">
            <div className="text-md italic">Sedang memproses transaksi...</div>
          </div>
        )}
        {/* <div className="">
          {statusCode === "200" && (
            <div className="">
              <div className="text-md text-green-500 italic">
                Transaksi Berhasil.
              </div>
              <p className="text-sm my-4">
                Silahkan Cek Daftar Riwayat Transaksi atau MyTickets untuk
                mengakses ticket anda.
              </p>
            </div>
          )}
          {statusCode === "201" && (
            <div className="">
              <div className="text-md text-red-500 italic">
                Transaksi Pending.
              </div>
              <p className="text-sm my-4">
                Anda belum menyelesaikan proses payment. Lakukan kembali proses
                transaksi dari awal.
              </p>
            </div>
          )}
          {statusCode === "500" && (
            <div className="">
              <div className="text-md text-red-500 italic">
                Transaksi Gagal.
              </div>
              <p className="text-sm my-4">
                Anda tidak menyelesaikan proses payment. Lakukan kembali proses
                transaksi dari awal.
              </p>
            </div>
          )}
          {statusCode === "505" && (
            <div className="">
              <div className="text-md text-red-500 italic">
                Transaksi Gagal.
              </div>
              <p className="text-sm my-4">
                Anda tidak menyelesaikan proses payment. Lakukan kembali proses
                transaksi dari awal.
              </p>
            </div>
          )}
          {statusCode === "401" && (
            <div className="">
              <div className="text-md text-red-500 italic">
                Transaksi Gagal.
              </div>
              <p className="text-sm my-4">
                Anda tidak menyelesaikan proses payment. Lakukan kembali proses
                transaksi dari awal.
              </p>
            </div>
          )}
          <div className="underline">
            <Link href={`/transaksi/registrasi`} className="text-sm font-bold">
              {" "}
              &lt;&lt; Go To Transaksi
            </Link>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default SuccessTransaction;
