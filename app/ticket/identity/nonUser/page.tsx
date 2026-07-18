"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import NavbarTicket from "@/components/pageComponent/navbar/navbarTiket";
import {
  gambar,
  kategoriTiket,
  nomorSeat,
  pertandingan,
  ticket,
  tokenDisc,
  transaksi,
  venueTiket,
} from "@prisma/client";
import { useFormState } from "react-dom";
import {
  updateDataTicket,
  updateDataTransaksi,
  updateDataTransaksiFree,
} from "@/components/ticket/identity/actions";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import {
  SubmitButton,
  SubmitButtonSeat,
} from "@/components/ticket/identity/button";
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
  const idTransaksi = params.get("id");
  const idPertandingan = params.get("idPertandingan");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [ticket, setTicket] = useState<ticket[]>([]);
  const [transaksi, setTransaksi] = useState<transaksi>();
  const [pertandingan, setPertandingan] = useState<pertandingan>();
  const [allKategoritiket, setAllKategoriTiket] = useState<kategoriTiket[]>([]);

  //TICKET FORM
  const { debounce } = useDebounce();
  const [idEditTiket, setIdEditTiket] = useState("");
  const [nama, setNama] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [sendEdit, setSendEdit] = useState("");
  const [editRes, setEditRes] = useState("");
  useEffect(() => {
    const fetchingEditTiket = async (url: string) => {
      const file = {
        id: idEditTiket,
        nama,
        noTelp,
      };
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(file),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setEditRes(data.res);
        });
    };

    if (sendEdit !== "") {
      fetchingEditTiket(`/api/tickets/identity/editNama?id=${idEditTiket}`);
    }
  }, [sendEdit]);

  useEffect(() => {
    const fetchRefresh = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTicket(data.ticket);
          setIdEditTiket("");
          setSendEdit("");
          setEditRes("");
        });
    };
    if (editRes === "success") {
      fetchRefresh(
        `/api/tickets/identity/editNama/refresh?id=${transaksi?.id}`,
      );
    }
  }, [editRes]);

  //SET SEAT
  const [klik, setKlik] = useState(false);
  const [seat, SetSeat] = useState<nomorSeat[]>([]);
  const [venue, setVenue] = useState<venueTiket>();
  const [catTiket, setCatTiket] = useState<kategoriTiket>();
  const [idKat, setIdKat] = useState("");

  const [idNomorSeat, setIdNomorSeat] = useState("");
  const [idTiket, setIdTiket] = useState("");
  const [stateSeat, formActionSeat] = useFormState(
    updateDataTicket.bind(null, idTiket),
    null,
  );

  const offKlik = () => {
    setKlik(!klik);
  };

  useEffect(() => {
    const fetchingSeat = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          SetSeat(data.seat);
          setVenue(data.venue);
          setCatTiket(data.catTiket);
          setIdKat("");
        });
    };
    if (idKat !== "") {
      fetchingSeat(`/api/tickets/seat?search=${idKat}`);
    }
  }, [idKat]);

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
  // useEffect(() => {
  //   if (ticket.length > 0) {
  //     const tkt = ticket[0];
  //     const pjk = allKategoritiket.filter(
  //       (dt) => dt.id === tkt.idKategoriTiket,
  //     )[0];

  //     if (pjk.isPajak == true) {
  //       setPajak(subTotal * 0.11);
  //       setIsPajak("yes");
  //     } else {
  //       setPajak(0);
  //     }
  //   }
  // }, [ticket]);

  //all
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTicket(data.ticket);
          setTransaksi(data.transaksi);
          setSession(data.session);
          setAllKategoriTiket(data.allKategoriTiket);
          setKlik(false);
        });
    };
    if (stateSeat?.message === "success") {
      fetching(`/api/tickets/identity/nonUser?idTransaksi=${idTransaksi}`);
    }
  }, [stateSeat]);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setTicket(data.ticket);
          setTransaksi(data.transaksi);
          setSession(data.session);
          setAllKategoriTiket(data.allKategoriTiket);
          setPertandingan(data.pertandingan);
        });
    };
    fetching(
      `/api/tickets/identity/nonUser?idTransaksi=${idTransaksi}&idPertandingan=${idPertandingan}`,
    );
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
          idUser: transaksi?.idUser,
          ticket,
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

  const fetchKalkulasi = () => {
    const tot = ticket.reduce((ttl, item) => {
      return ttl + item.total;
    }, 0);
    setHargaProduk(tot);
  };

  // useEffect(() => {
  //   if (ticket.length > 0) {
  //     const tkt = ticket[0];
  //     const pjk = allKategoritiket.filter(
  //       (dt) => dt.id === tkt.idKategoriTiket,
  //     )[0];

  //     if (pjk.isPajak == true) {
  //       setPajak(subTotal * 0.11);
  //       setIsPajak("yes");
  //     } else {
  //       setPajak(0);
  //     }
  //   }
  // }, [ticket]);

  const fetchingKupon = () => {
    if (tokenDisc) {
      if (tokenDisc.forProduct === "all") {
        if (tokenDisc.kategori === "percent") {
          const ds = (hargaProduk * tokenDisc.jumlah) / 100;
          setDiscKupon(ds);
        } else {
          setDiscKupon(tokenDisc.jumlah);
        }
      } else {
        const listProdukDis = ticket.filter(
          (dt) => dt.id === tokenDisc.forProduct,
        );
        const jmlDiskon = listProdukDis.reduce((a, b) => a + b.harga, 0);
        if (tokenDisc.kategori === "percent") {
          const ds = (jmlDiskon * tokenDisc.jumlah) / 100;
          setDiscKupon(ds);
        } else {
          setDiscKupon(tokenDisc.jumlah);
        }
      }
    }
  };
  useEffect(() => {
    if (resToken === "success") {
      fetchingKupon();
    } else {
      setDiscKupon(0);
    }
  }, [resToken, ticket]);

  // const fetchTotal = () => {
  //   if (isPajak === "yes") {
  //     setPajak(taxFix);
  //     setTotal(totalSub);
  //   } else {
  //     setPajak(0);
  //     setTotal(subTotal);
  //   }
  // };

  useEffect(() => {
    const fetchKalkulasi = () => {
      if (ticket.length > 0) {
        const tot = ticket.reduce((ttl, item) => {
          return ttl + item.total;
        }, 0);
        setHargaProduk(tot);
        if (tot) {
          const sub = tot - discKupon;
          setSubTotal(sub);
          if (sub) {
            const tkt = ticket[0];
            const pjk = allKategoritiket.filter(
              (dt) => dt.id === tkt.idKategoriTiket,
            )[0];
            if (pjk.isPajak == true) {
              setIsPajak("yes");
              const tax = sub * persentasePajak;
              setTaxFix(tax);
              const totalSubs = sub + tax;
              setTotal(totalSubs);
            } else {
              setIsPajak("no");
              setTaxFix(0);
              const totalSubs = sub;
              setTotal(totalSubs);
            }
          }
        }
      }
    };
    fetchKalkulasi();
  }, [ticket, discKupon]);

  return (
    <div className="">
      <ScrollToTop />
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="laptop:w-[75%] laptop:mx-4">
        <div className="mt-12 bg-stone-100">
          <div className="mx-4 my-2 px-2 py-4 rounded-xl">
            <div className="flex justify-center items-center">
              <div className="text-center">
                <div className="flex justify-center">
                  <Image
                    src={pertandingan?.logoA || "/kosong.png"}
                    alt="logo"
                    width={100}
                    height={100}
                    className="w-[50px]"
                  />
                </div>
                <div className="my-2 text-[13px] font-bold">
                  {pertandingan?.timA}
                </div>
              </div>
              <div className="mx-2 font-bold text-xl">VS</div>
              <div className="text-center">
                <div className="flex justify-center">
                  <Image
                    src={pertandingan?.logoB || "/kosong.png"}
                    alt="logo"
                    width={100}
                    height={100}
                    className="w-[50px]"
                  />
                </div>
                <div className="my-2 text-[13px] font-bold">
                  {pertandingan?.timB}
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center">
              <p className="text-slate-600">----------</p>
              <p className={`text-[12px] mx-4 px-2 rounded-md`}>
                {pertandingan?.nomorTanding}
              </p>
              <p className="text-slate-600">----------</p>
            </div>
            <div className="text-center py-1">
              <div className="flex justify-center text-[12px]">
                <p className="mx-1">{pertandingan?.tanggal}</p>
                <p className="mx-1">|</p>
                <p className="mx-1">{pertandingan?.venue}</p>
              </div>
              <p className="my-1">{pertandingan?.pukul}</p>
            </div>
          </div>
        </div>
        <div className="mx-4 font-bold text-xl">1. Ticket List</div>
        <div className="">
          {ticket.map((item: ticket, no: any) => {
            const kate = allKategoritiket.filter(
              (dt) => dt.id === item.idKategoriTiket,
            )[0];
            return (
              <div className="bg-stone-100 m-2 rounded-xl p-2" key={item.id}>
                <div className="">
                  <div className="italic font-bold text-white bg-slate-500 p-1 rounded-md">
                    MyTicket - {no + 1}
                  </div>
                  <div className="flex justify-between">
                    <div className="px-1 py-3 w-[90%]">
                      <div className="flex items-center my-1">
                        <p className="w-[40%]">Name :</p>
                        {idEditTiket === item.id ? (
                          <div className="">
                            <input
                              type="text"
                              onChange={(e: any) => setNama(e.target.value)}
                              defaultValue={item.nama}
                            />
                          </div>
                        ) : (
                          <p className="w-[60%] font-bold underline">
                            {item.nama}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center my-1">
                        <p className="w-[40%]">No Telp/WA :</p>
                        {idEditTiket === item.id ? (
                          <div className="">
                            <input
                              type="text"
                              onChange={(e: any) => setNoTelp(e.target.value)}
                              defaultValue={item.noTelp}
                            />
                          </div>
                        ) : (
                          <p className="w-[60%] font-bold underline">
                            {item.noTelp}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center my-1">
                        <p className="w-[40%]">Price :</p>
                        <p className="w-[60%]">{rupiah.format(item.harga)}</p>
                      </div>
                      <div className="flex items-center my-1">
                        <p className="w-[40%]">Category :</p>
                        <p className="w-[60%]">{item.kategoriTiket}</p>
                      </div>
                      <div className="mt-4">
                        <div className="italic">Number Seat :</div>
                        <div className="bg-stone-200 p-1 w-[40%] font-bold">
                          {item.noSeat}
                        </div>
                      </div>
                    </div>
                    <div className="px-1 py-3 w-[10%]">
                      {idEditTiket !== item.id ? (
                        <CiEdit
                          size={25}
                          className="text-slate-500"
                          onClick={() => {
                            setIdEditTiket(item.id);
                            setNama(item.nama);
                            setNoTelp(item.noTelp);
                          }}
                        />
                      ) : (
                        <IoMdSend
                          size={25}
                          className="text-slate-500"
                          onClick={() => setSendEdit("send")}
                        />
                      )}
                    </div>
                  </div>
                </div>
                {kate?.seatCat === "seat" ? (
                  <div className="">
                    <div className="flex py-2 justify-around items-center mt-4 cursor-pointer">
                      <div
                        onClick={() => {
                          setKlik(!klik);
                          setIdKat(item.idKategoriTiket);
                          setIdTiket(item.id);
                        }}
                        className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
                      >
                        <div className="tracking-wider font-bold">
                          Pilih Seat
                        </div>
                        <CgOptions className="" size={20} />
                      </div>
                    </div>
                    {item.idSeat !== "belum" ? (
                      <div className="text-center">
                        <p className="text-green-500 text-sm">
                          Seat number saved.
                        </p>
                      </div>
                    ) : (
                      <></>
                    )}
                  </div>
                ) : (
                  <></>
                )}
                <div className="text-center">
                  {state?.message === "gagal" && (
                    <p className="text-red-500 text-sm">
                      Nomor Kursi Tidak Tersedia. Silahkan Refresh Page.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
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
          <form action={discKupon >= hargaProduk ? formActionFree : formAction}>
            <div className="mx-4 my-2">
              <div className="mb-4 font-bold text-xl">2. Fill Number</div>
              <div className="hidden">
                <p className="p-1">Nama :</p>
                <input
                  type="text"
                  name="nama"
                  className="hidden"
                  placeholder="Nama Lengkap..."
                  defaultValue={transaksi?.nama}
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.nama}
                  </p>
                </div>
              </div>
              <div className="hidden">
                <p className="p-1">Email :</p>
                <input
                  type="text"
                  name="email"
                  className="hidden"
                  placeholder="email..."
                  defaultValue={transaksi?.email}
                />
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-sm text-red-500 mt-2">
                    {state?.error?.email}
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
            <div className="h-[60%] overflow-y-scroll">
              <div className="">
                <Link href={venue?.gambar || "/user.jpg"}>
                  <Image
                    src={venue ? venue.gambar : "/stadium.jpg"}
                    alt="gambar"
                    width={300}
                    height={300}
                  />
                </Link>
              </div>
              <p className="text-xs mt-2">Choose Seat :</p>
              <div
                className={`grid ${catTiket?.grid} ${catTiket?.gridLaptop} gap-1 my-2`}
              >
                {seat.map((item: nomorSeat, no: any) => (
                  <div className="" key={item.id}>
                    {item.isActive == true ? (
                      <div
                        className={`${
                          item.id === idNomorSeat
                            ? `bg-slate-500`
                            : `${catTiket?.warnaBg} ${catTiket?.textColor}`
                        } cursor-pointer rounded-md p-1`}
                      >
                        <div className="text-xs text-center">
                          <option
                            value={item.id}
                            onClick={(e: any) => setIdNomorSeat(e.target.value)}
                          >
                            {item.title}
                          </option>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-stone-100 rounded-md p-1">
                        <div className="text-xs text-center opacity-40">
                          <div className="">{item.title}</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <form action={formActionSeat} className="h-[30%]">
              <input
                type="text"
                name="idNomorSeat"
                className="hidden"
                value={idNomorSeat}
                readOnly
              />
              {stateSeat?.message === "gagal" ? (
                <div className="text-center my-4 text-red-500 italic">
                  Seat Tidak Tersedia.
                </div>
              ) : (
                <></>
              )}
              {/* <div aria-live="polite" aria-atomic="true">
                <p className="text-sm text-red-500 mt-2">{state?.message}</p>
              </div> */}
              <div className="mb-4 pt-4">
                <SubmitButtonSeat label="update" />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetIdentityTicket;
