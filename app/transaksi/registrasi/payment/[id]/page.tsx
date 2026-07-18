import React from "react";
import { auth } from "@/auth";
import Script from "next/script";
import Link from "next/link";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import CashPaymentButton from "@/components/transaksi/team/cashPayment";
import { redirect } from "next/navigation";
import { getDataTransaksiById } from "@/components/transaksi/data";
import MenungguPembayaranRegis from "@/components/transaksi/team/menungguPembayaran";

const riwayatTrans = async ({ params }: { params: { id: string } }) => {
  const session: any = await auth();
  const user = session?.user;
  const list = await getDataTransaksiById(params.id);
  if (!list) return redirect("/");
  const role = user ? user.role : "user";

  return (
    <div className="h-full mb-8">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <Script
        src={process.env.NEXT_PUBLIC_MIDTRANS_SNAP_URL}
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      />
      <div className="tablet:mx-10 laptop:mx-14 laptop:w-1/2">
        <div className="my-10">
          <div className="text-lg font-bold my-3 mx-6 border-b my-4">
            Pembayaran
          </div>
          <div className="">
            <div className="w-full p-3 flex">
              <div className="flex justify-between w-full">
                <div className="">
                  <div className="text-[15px] font-medium">
                    {list.namaProduk}
                  </div>
                  <div className="m-1 text-sm font-medium text-slate-500">
                    {rupiah.format(list.total)}
                  </div>
                  <div className="text-[11px] text-slate-500 italic">
                    No Transaksi : {list.id}
                  </div>
                  <div className="text-[11px] text-slate-500 italic">
                    Tanggal : {tanggal.format(list.createdAt)}
                  </div>
                  <div className="text-[11px] text-slate-500 bg-green-100 italic">
                    Status : {list.statusBayar}
                  </div>
                </div>
                <Link
                  href={`/transaksi/registrasi/${list.id}`}
                  className="text-[11px] text-slate-500 italic self-start p-4 underline active:bg-blue-200"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
            {list.statusBayar === "Lunas" && (
              <div className="">
                <div className="text-center bg-stone-100 p-2 rounded-xl mx-[10%]">
                  <p className="font-bold text-green-500 text-md">
                    Transaksi Anda Berhasil.
                  </p>
                  <p className="text-sm italic my-2">
                    Silahkan cek detail transaksi produk anda.
                  </p>
                </div>
                <div className="flex justify-center my-4">
                  <button className="bg-slate-800 text-white p-2 rounded-md">
                    <Link
                      href={`/registration/team/akun?team=${list.idProduk}&landing=regis`}
                    >
                      Back to Dashboard
                    </Link>
                  </button>
                </div>
              </div>
            )}
            {list.statusBayar === "Menunggu Pembayaran" && (
              <div className="my-2">
                <MenungguPembayaranRegis data={list} />
              </div>
            )}
            {list.statusBayar === "Out of Order" && (
              <div className="text-red-500 text-center italic">
                Your Payment expired
              </div>
            )}
            {list.statusBayar === "Gagal" && (
              <div className="text-red-500 text-center italic">
                Transaksi Anda Gagal
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default riwayatTrans;
