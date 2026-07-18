"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import NavbarTicket from "@/components/pageComponent/navbar/navbarTiket";
import { gambar, imageDokTrans, tokenDisc, transaksi } from "@prisma/client";
import { useFormState } from "react-dom";
import {
  updateDataTransaksi,
  updateDataTransaksiFree,
} from "@/components/dokumentasi/identity/actions";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { SubmitButton } from "@/components/ticket/identity/button";
import Image from "next/image";
import Link from "next/link";
import { CgOptions } from "react-icons/cg";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { TfiClose } from "react-icons/tfi";
import { CiEdit } from "react-icons/ci";
import { IoIosArrowDown, IoIosArrowUp, IoMdSend } from "react-icons/io";
import Navbar from "@/components/pageComponent/navbar/page";

const SetIdentityTicket = () => {
  const router = useRouter();
  const params = useSearchParams();
  const idTransaksi = params.get("idTrans");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [transaksi, setTransaksi] = useState<transaksi>();
  const [items, setItems] = useState<imageDokTrans[]>([]);

  const [klik, setKlik] = useState(false);

  //TRANSAKSI
  const [isPajak, setIsPajak] = useState("");
  const [state, formAction] = useFormState(
    updateDataTransaksi.bind(null, transaksi ? transaksi.id : ""),
    null,
  );

  const [stateFree, formActionFree] = useFormState(
    updateDataTransaksiFree.bind(null, transaksi ? transaksi.id : ""),
    null,
  );

  const [payment, setPaymant] = useState<gambar[]>([]);

  const qris = payment.filter((item) => item.title === "qris");
  const bank = payment.filter((item) => item.title === "bank");
  const [metode, setMetode] = useState("");

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setPaymant(data.gambar);
        });
    };
    fetching(`/api/gateway/paymentBank?id=payment`);
  }, []);

  //all

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTransaksi(data.transaksi);
          setItems(data.items);
          setSession(data.session);
        });
    };
    fetching(`/api/dokumentasi/checkout/identity?idTrans=${idTransaksi}`);
  }, []);

  // KUPON DISKON
  const [token, setToken] = useState("");
  const [butToken, setButToken] = useState("");
  const [discKupon, setDiscKupon] = useState(0);
  const [butKupon, setButKupon] = useState(false);
  const [butClaim, setButClaim] = useState(false);
  //res
  const [tokenDisc, setTokenDisc] = useState<tokenDisc>();
  const [resToken, setResToken] = useState("");

  useEffect(() => {
    const fetchTokenDisc = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          idUser: user.id,
          items,
        }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTokenDisc(data.tokenDisc);
          setResToken(data.resToken);
          setButToken("");
          setButClaim(false);
        });
    };
    if (butToken !== "") {
      fetchTokenDisc(`/api/tickets/identity/tokenDiscNew`);
    }
  }, [butToken]);

  // KALKULASI
  const persentasePajak = 0.11;
  const [hargaProduk, setHargaProduk] = useState(0);
  const [subTotal, setSubTotal] = useState(0);
  const [taxFix, setTaxFix] = useState(0);
  const [total, setTotal] = useState(0);

  // const fetchingKupon = () => {
  //   if (tokenDisc) {
  //     if (tokenDisc.forProduct === "all") {
  //       if (tokenDisc.kategori === "percent") {
  //         const ds = (hargaProduk * tokenDisc.jumlah) / 100;
  //         setDiscKupon(ds);
  //       } else {
  //         setDiscKupon(tokenDisc.jumlah);
  //       }
  //     } else {
  //       const listProdukDis = ticket.filter(
  //         (dt) => dt.id === tokenDisc.forProduct,
  //       );
  //       const jmlDiskon = listProdukDis.reduce((a, b) => a + b.harga, 0);
  //       if (tokenDisc.kategori === "percent") {
  //         const ds = (jmlDiskon * tokenDisc.jumlah) / 100;
  //         setDiscKupon(ds);
  //       } else {
  //         setDiscKupon(tokenDisc.jumlah);
  //       }
  //     }
  //   }
  // };
  useEffect(() => {
    if (resToken === "success") {
      // fetchingKupon();
    } else {
      setDiscKupon(0);
    }
  }, [resToken, items]);

  useEffect(() => {
    const fetchKalkulasi = () => {
      if (items.length > 0) {
        const tot = items.reduce((ttl, item) => {
          return ttl + item.harga;
        }, 0);
        setHargaProduk(tot);
        if (tot) {
          const sub = tot - discKupon;
          setSubTotal(sub);
          if (sub) {
            if (isPajak === "yes") {
              const tax = sub * persentasePajak;
              setTaxFix(tax);
              const totalSubs = sub + tax;
              setTotal(totalSubs);
            } else {
              setTaxFix(0);
              const totalSubs = sub;
              setTotal(totalSubs);
            }
          }
        }
      }
    };
    fetchKalkulasi();
  }, [items, discKupon]);

  return (
    <div className="">
      <ScrollToTop />
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="laptop:w-[75%] laptop:mx-4">
        <div className="mx-4 font-bold text-xl">Picture List</div>
        <div className="">
          <div className="mb-5">
            <div className="flex items-center py-1 px-4 ">
              <p className="text-xl font-bold w-[70%]">Punya Kupon Diskon ?</p>
              <div
                className="w-[30%] flex justify-center active:bg-blue-200"
                onClick={() => setButKupon(!butKupon)}
              >
                {butKupon ? (
                  <IoIosArrowUp size={20} />
                ) : (
                  <IoIosArrowDown size={20} />
                )}
              </div>
            </div>
            {butKupon ? (
              <div className="p-4">
                <div className="text-sm mx-2 my-1 font-bold italic">
                  # Kupon Discount :
                </div>
                <div className="flex">
                  <input
                    type="text"
                    className="py-2 px-4 rounded-md border border-gray-400 w-full"
                    placeholder="Masukan Kupon Jika Punya..."
                    onChange={(e: any) => setToken(e.target.value)}
                  />
                  {token !== "" ? (
                    <button
                      className={`${butClaim == true ? `bg-slate-500` : `bg-slate-800`} rounded-lg p-2 mx-2 text-white text-sm`}
                      onClick={() => {
                        setButToken("submit");
                        setButClaim(true);
                        setResToken("");
                      }}
                    >
                      {butClaim == true ? `Processing...` : `Claim`}
                    </button>
                  ) : (
                    <></>
                  )}
                </div>
                <div aria-live="polite" aria-atomic="true">
                  <div className="text-sm text-slate-700 mt-2 italic">
                    {resToken === "success" ? (
                      <div className="">
                        Selamat Anda Mendapatkan Diskon Sebesar :{" "}
                        {rupiah.format(discKupon)}
                      </div>
                    ) : (
                      <div className="">{resToken}</div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <></>
            )}
          </div>
        </div>
        <div className="">
          <div className="mx-4 my-2">
            <div className="p-1">
              <div className="flex justify-between items-center">
                <p className="text-slate-600">Jumlah Harga Produk :</p>
                <p className="">{rupiah.format(hargaProduk)}</p>
              </div>
              {discKupon != 0 ? (
                <div className="flex justify-between items-center border-b mb-2 pb-2">
                  <p className="italic text-slate-600">Disc (Kupon) :</p>
                  <p className="">-( {rupiah.format(discKupon || 0)} )</p>
                </div>
              ) : (
                <></>
              )}
              <div
                className={
                  discKupon > 0 ? `flex justify-between items-center` : `hidden`
                }
              >
                <p className="text-slate-600">Sub Total :</p>
                <p className="">{rupiah.format(subTotal)}</p>
              </div>
              <div
                className={
                  isPajak === "yes"
                    ? `flex justify-between items-center`
                    : `hidden`
                }
              >
                <p className="text-slate-600">Pajak PPN ( 11% ) :</p>
                <p className="italic text-slate-400">{rupiah.format(taxFix)}</p>
              </div>
              <div className="flex justify-between items-center m-3">
                <p className="text-md font-bold">Total :</p>
                {total > 1 ? (
                  <p className="text-md font-bold">{rupiah.format(total)}</p>
                ) : (
                  <p className="text-md font-bold">Rp 0,-</p>
                )}
              </div>
            </div>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mx-4 my-2">
              {discKupon >= hargaProduk ? stateFree?.message : state?.message}
            </p>
          </div>
          <form
            action={discKupon >= hargaProduk ? formActionFree : formAction}
            className={user?.id === "" ? `hidden` : ``}
          >
            <div className="mx-4 my-2">
              <div className="mb-4 font-bold text-xl">
                2. Fill Your Identity
              </div>
              <div className="mb-4 pt-2">
                <p className="p-1">Nama :</p>
                <input
                  type="text"
                  name="nama"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Nama Lengkap..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {discKupon >= hargaProduk
                      ? stateFree?.error?.nama
                      : state?.error?.nama}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="p-1">Email :</p>
                <input
                  type="text"
                  name="email"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="email..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {discKupon >= hargaProduk
                      ? stateFree?.error?.email
                      : state?.error?.email}
                  </p>
                </div>
              </div>
              <div className="mb-4 pt-2">
                <p className="p-1">No Telp / WA :</p>
                <input
                  type="text"
                  name="noTelp"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="No Telp..."
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {discKupon >= hargaProduk
                      ? stateFree?.error?.noTelp
                      : state?.error?.noTelp}
                  </p>
                </div>
              </div>
              <div
                className={`${discKupon >= hargaProduk ? `hidden` : ``} mb-4 pt-2`}
              >
                <div className="mb-4 font-bold text-xl">3. Payment Method</div>
                <p className="text-sm my-1 italic">
                  Silahkan pilih metode pembayaran anda :
                </p>
                <div className="flex justify-center my-4 text-[18px]">
                  <option
                    value="cash"
                    className={`${
                      metode === "cash"
                        ? `bg-slate-500 text-white`
                        : `bg-stone-100`
                    } mx-2 py-2 px-12 rounded-md cursor-pointer`}
                    onClick={(e: any) => setMetode(e.target.value)}
                  >
                    Cash
                  </option>
                  <option
                    value="online"
                    className={`${
                      metode === "online"
                        ? `bg-slate-500 text-white`
                        : `bg-stone-100`
                    } mx-2 py-2 px-12 rounded-md cursor-pointer`}
                    onClick={(e: any) => setMetode(e.target.value)}
                  >
                    Online
                  </option>
                </div>
                <div className="">
                  {metode === "cash" && (
                    <div className="">
                      <p className="text-sm">
                        Pembayaran dilakukan secara CASH dengan menyertakan
                        barcode ID transaksi anda kepada panitia penyelenggara
                        (Ticketing Offline) setelah anda melakukan checkout.
                      </p>
                      <p className="text-sm italic my-1 text-slate-500">
                        Ket : Tidak dipungut biaya tambahan.
                      </p>
                    </div>
                  )}
                  {metode === "online" && (
                    <div className="">
                      <p className="text-sm">
                        Pembayaran dilakukan secara NON CASH melalui layanan
                        penyedia payment gateway.
                      </p>
                      <div className="my-3">
                        <div className={qris.length > 0 ? `my-1` : `hidden`}>
                          <p className="text-xs font-bold">Digital Payment</p>
                          <div className="flex items-center justify-start my-2">
                            {qris.map((item: gambar) => (
                              <Image
                                src={item.image}
                                alt=""
                                width={50}
                                height={50}
                                className="mx-1"
                                key={item.id}
                              />
                            ))}
                          </div>
                        </div>
                        <div className={bank.length > 0 ? `my-1` : `hidden`}>
                          <p className="text-xs font-bold">M-Banking</p>
                          <div className="flex items-center justify-start my-2">
                            {bank.map((item: gambar) => (
                              <Image
                                src={item.image}
                                alt=""
                                width={50}
                                height={50}
                                className="mx-1"
                                key={item.id}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm italic my-1 text-slate-500">
                        Ket : Harga di atas belum termasuk biaya layanan admin
                        payment gate.
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <div aria-live="polite" aria-atomic="true">
                <p className="text-sm text-red-500 mt-2">
                  {discKupon >= hargaProduk
                    ? stateFree?.error?.metodeBayar
                    : state?.error?.metodeBayar}
                </p>
              </div>
              <div className="mb-4 pt-4">
                <SubmitButton label="upload" />
              </div>
            </div>
            <input
              type="text"
              name="pajak"
              className="hidden"
              value={taxFix}
              readOnly
            />
            <input
              type="text"
              name="disc"
              className="hidden"
              value={discKupon}
              readOnly
            />
            <input
              type="text"
              name="total"
              className="hidden"
              value={total}
              readOnly
            />
            <input
              type="text"
              name="metodeBayar"
              className="hidden"
              onChange={(e: any) => setMetode(e.target.value)}
              value={discKupon >= hargaProduk ? "free" : metode}
            />
          </form>
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out` : `-top-[150%] ease-out`
        } bg-stone-500/80 fixed laptop:w-[80%] w-full h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <TfiClose size={25} />
            </button>
          </div>
          <div className="mt-4 mx-4 h-screen">
            <p className="font-bold text-xl h-[10%]">Set Your Seat</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetIdentityTicket;
