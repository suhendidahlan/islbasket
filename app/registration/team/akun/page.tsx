"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoMdLogOut } from "react-icons/io";
import { useRouter, useSearchParams } from "next/navigation";
import {
  dokumen,
  gambar,
  infoRegis,
  team,
  transaksi,
  User,
  youtube,
} from "@prisma/client";
import { PiDownloadFill } from "react-icons/pi";
import { FiArrowDown, FiArrowRight, FiArrowUp } from "react-icons/fi";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { useFormState } from "react-dom";
import { updateDataRegis } from "@/components/registration/team/actions";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { SubmitButtonRegis } from "@/components/registration/team/button";
import { storeDataTransaksiTeam } from "@/components/transaksi/team/actions";
import ListPemain from "@/components/registration/pemain/listPemain";
import { DocEvent, ImageEvent } from "@/components/pageComponent/image/event";
import { TfiClose } from "react-icons/tfi";

const Page = () => {
  const router = useRouter();
  const params = useSearchParams();
  const idTeam = params.get("team");
  const landing = params.get("landing");
  const { debounce } = useDebounce();
  const [team, setTeam] = useState<team | undefined>();
  const [info, setInfo] = useState<infoRegis[]>([]);
  const [transaksi, setTransaksi] = useState<transaksi[]>([]);
  const [user, setUser] = useState<User | undefined>();
  const [paymentTutorial, setPaymentTutorial] = useState<youtube[]>([]);
  const [formulir, setFormulir] = useState<youtube[]>([]);
  const [regulasi, setRegulasi] = useState<dokumen[]>([]);
  const [form, setForm] = useState<dokumen[]>([]);
  const [payment, setPayment] = useState<gambar[]>([]);

  const [logo, setLogo] = useState<gambar[]>([]);
  const [navLogoA, setNavLogoA] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[4]);
    }
  }, [logo]);

  const [akses, setAkses] = useState<boolean>(true);

  if (akses == false) {
    router.push("/notFound");
  }

  const [editTeamBtn, setEditTeamBtn] = useState(false);

  const [state, formActionTeam] = useFormState(
    updateDataRegis.bind(null, team ? team.id : "no data"),
    null,
  );
  const [namaTim, setNamaTim] = useState("");
  const [alamatTim, setAlamatTim] = useState("");
  const [julukan, setJulukan] = useState("");
  const [namaSupporter, setNamaSupporter] = useState("");

  const handleSave = () => {
    setEditTeamBtn(false);
  };
  const debounceSave = debounce(handleSave, 3000);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setTeam(data.team);
        setInfo(data.info);
        setTransaksi(data.transaksi);
        setPaymentTutorial(data.paymentTutorial);
        setFormulir(data.formulir);
        setRegulasi(data.regulasi);
        setForm(data.form);
        setPayment(data.payment);
        setUser(data.user);
        setAkses(data.akses);
        setLogo(data.logo);
      });
  };

  //PEMBAYARAN
  const [bayar, setBayar] = useState(false);
  const adm = team ? team.admJumlah : 0;
  const [jumlahBayar, setJumlahBayar] = useState(0);
  const [jenisBayar, setJenisBayar] = useState("");
  const dp = 0.5 * (team ? team.admJumlah : 0);
  const [stateRegis, formActionRegis] = useFormState(
    storeDataTransaksiTeam,
    null,
  );
  const pajak = 0;
  const disc = 0;

  const qris = payment.filter((item) => item.title === "qris");
  const bank = payment.filter((item) => item.title === "bank");
  const [metode, setMetode] = useState("");

  useEffect(() => {
    fetching(`/api/registration/team?idTeam=${idTeam}`);
  }, []);

  //download
  const [imgDown, setImgDown] = useState("");
  const [nameFile, setNameFile] = useState("");
  const [res, setRes] = useState("");
  const [downLoading, setDownLoading] = useState("");
  useEffect(() => {
    const fetchImg = async (url: string) => {
      const data = await fetch(url);
      const response = await data.blob();
      // 3. Buat URL sementara untuk Blob tersebut
      const myUrl = URL.createObjectURL(response);
      const link = document.createElement("a");
      link.href = myUrl;
      link.setAttribute("download", `${nameFile}`); // Forces download instead of opening in browser
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setImgDown("");
      setRes("");
      setDownLoading("");
    };
    if (imgDown !== "") {
      fetchImg(`/api/download/pdf?key=${imgDown}`);
    }
  }, [imgDown]);

  //view
  const [view, setView] = useState("");
  const [viewDok, setViewDok] = useState("");

  return (
    <div className="">
      <div className="bg-slate-200 px-6 py-4 fixed top-0 w-full z-10">
        <div className="flex justify-between">
          <div className="">
            <Image
              src={navLogoA?.image || "/kosong.png"}
              alt=""
              width={120}
              height={120}
            />
          </div>
          <div className="flex justify-end items-center">
            <Link href="/" className="text-xs font-bold text-slate-500 italic">
              Log out
            </Link>
            <Link href="/" className="px-2">
              <IoMdLogOut size={30} className="text-slate-900" />
            </Link>
          </div>
        </div>
        <div className="mt-4 py-2 bg-white rounded-xl font-bold tracking-wide">
          <div className="flex justify-around py-1">
            <div
              className={`text-slate-400 cursor-pointer ${
                landing === "regis"
                  ? `bg-slate-200 px-4 rounded-xl text-slate-700 text-sm`
                  : `text-xs`
              }`}
              onClick={() =>
                router.push(
                  `/registration/team/akun?team=${idTeam}&landing=regis`,
                )
              }
            >
              Registration
            </div>
            <div
              className={`text-slate-400 cursor-pointer ${
                landing === "team"
                  ? `bg-slate-200 px-4 rounded-xl text-slate-700 text-sm`
                  : `text-xs`
              }`}
              onClick={() =>
                router.push(
                  `/registration/team/akun?team=${idTeam}&landing=team`,
                )
              }
            >
              Team
            </div>
            <div
              className={`text-slate-400 cursor-pointer ${
                landing === "pemain"
                  ? `bg-slate-200 px-4 rounded-xl text-slate-700 text-sm`
                  : `text-xs`
              }`}
              onClick={() =>
                router.push(
                  `/registration/team/akun?team=${idTeam}&landing=pemain`,
                )
              }
            >
              Pemain
            </div>
            {/* {team?.bayarJumlah == team?.admJumlah || team?.bayarJumlah == dp ? (
              <div
                className={`text-slate-400 cursor-pointer ${
                  landing === "pemain"
                    ? `bg-slate-200 px-4 rounded-xl text-slate-700 text-sm`
                    : `text-xs`
                }`}
                onClick={() =>
                  router.push(
                    `/registration/team/akun?team=${idTeam}&landing=pemain`
                  )
                }
              >
                Pemain
              </div>
            ) : (
              <></>
            )} */}
          </div>
        </div>
      </div>
      <div className="mt-[130px] laptop:flex laptop:justify-center">
        <div className="laptop:w-[80%]">
          {landing === "regis" && (
            <div className="laptop:mx-10">
              <div className="flex justify-between m-4 p-2">
                <div className="text-center font-bold">Team Dashboard</div>
              </div>
              <div className="laptop:p-10 flex bg-slate-100 text-sm m-4 items-center p-2 rounded-xl">
                <div className="w-[75%]">
                  <div className="mb-1">
                    <div className="text-slate-500 font-bold text-xs">
                      # Team
                    </div>
                    <div className="text-black font-bold tracking-wide">
                      {team?.namaSekolah}
                    </div>
                  </div>
                  <div className="mb-2">
                    <div className="text-slate-400 font-bold text-xs italic">
                      ( {team?.nomorTanding} )
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="">
                    <Image
                      src={team ? team.logo : "/kosong.png"}
                      alt=""
                      width={70}
                      height={70}
                    />
                  </div>
                </div>
              </div>
              <div className="laptop:p-10 bg-slate-100 text-sm m-2 items-center p-2 rounded-xl">
                <div className="flex w-full">
                  <div className="w-1/2">
                    <div className="mb-1">
                      <div className="text-slate-500 font-bold text-xs">
                        Registration
                      </div>
                      <div className="text-black tracking-wide">
                        {rupiah.format(team ? team.admJumlah : 0)} ,-
                      </div>
                    </div>
                  </div>
                  <div className="w-1/2">
                    <div className="mb-1">
                      <div className="text-slate-500 font-bold text-xs">
                        # Payment/s
                      </div>
                      <div className="text-black font-bold tracking-wide">
                        {rupiah.format(team ? team.bayarJumlah : 0)} ,-
                      </div>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="my-3">
                    <div className="text-slate-500 font-bold text-xs">
                      # Status
                    </div>
                    {team && (
                      <div className="">
                        {team.bayarJumlah >= team.admJumlah ? (
                          <div className="text-white bg-green-600 px-2 w-1/2 p-1 font-bold tracking-wide text-xs">
                            Lunas
                          </div>
                        ) : (
                          <div className="text-white bg-red-600 px-2 w-1/2 p-1 font-bold tracking-wide text-xs">
                            Belum Lunas
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="">
                    <p className="py-1 font-bold">Transactions</p>
                    <div className="flex items-center border-b py-1">
                      <p className="w-[10%]">No</p>
                      <p className="w-[40%]">Items</p>
                      <p className="w-[30%]">Jumlah</p>
                      <p className="w-[20%]">Details</p>
                    </div>
                    <div className="">
                      {transaksi.map((item: transaksi, no: any) => (
                        <div
                          className="flex items-center py-1 my-2"
                          key={item.id}
                        >
                          <p className="w-[10%]">{no + 1}</p>
                          <p className="w-[40%]">Registration ({item.size})</p>
                          <p className="w-[30%]">{rupiah.format(item.total)}</p>
                          <div className="w-[20% active:bg-blue-200">
                            <Link href={`/transaksi/registrasi/${item.id}`}>
                              <FiArrowRight />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="">
                {team?.admJumlah == team?.bayarJumlah ? (
                  <></>
                ) : (
                  <div className="laptop:flex laptop:justify-center">
                    <div className="px-4 laptop:w-[50%]">
                      {bayar ? (
                        <form action={formActionRegis} className="">
                          <p className="font-bold border-b py-2 my-2">
                            Registration Payment
                          </p>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Nama :
                            </p>
                            <input
                              type="text"
                              name="nama"
                              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                              placeholder="Nama..."
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {stateRegis?.error?.nama}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              No Telp / WA :
                            </p>
                            <input
                              type="text"
                              name="noTelp"
                              placeholder="No Telp / WA..."
                              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {stateRegis?.error?.noTelp}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Jumlah Bayar :
                            </p>
                            <input
                              type="text"
                              name="jenisBayar"
                              className="hidden"
                              value={jenisBayar}
                              onChange={(e: any) =>
                                setJenisBayar(e.target.value)
                              }
                            />
                            <input
                              type="number"
                              name="harga"
                              className="hidden"
                              value={jumlahBayar}
                              onChange={(e: any) =>
                                setJumlahBayar(e.target.value)
                              }
                            />
                            <div className="py-2 px-4 rounded-sm border border-gray-400 w-full">
                              {rupiah.format(jumlahBayar)}
                            </div>
                            {dp == team?.bayarJumlah ? (
                              <div className="grid grid-cols-2 gap-2 m-4 text-sm">
                                <option
                                  value={`sisa`}
                                  onClick={(e: any) => {
                                    setJumlahBayar(0.5 * adm);
                                    setJenisBayar(e.target.value);
                                  }}
                                  className={
                                    jumlahBayar == 0.5 * adm
                                      ? `bg-green-100 p-2 rounded-md`
                                      : `bg-stone-100 p-2 rounded-md`
                                  }
                                >
                                  Sisa ({rupiah.format(0.5 * adm)})
                                </option>
                              </div>
                            ) : (
                              <div className="grid grid-cols-2 gap-2 m-4  text-sm">
                                <option
                                  value={`dp`}
                                  onClick={(e: any) => {
                                    setJumlahBayar(0.5 * adm);
                                    setJenisBayar(e.target.value);
                                  }}
                                  className={
                                    jumlahBayar == 0.5 * adm
                                      ? `bg-green-100 p-2 rounded-md`
                                      : `bg-stone-100 p-2 rounded-md`
                                  }
                                >
                                  DP ({rupiah.format(0.5 * adm)})
                                </option>
                                <option
                                  value={`full`}
                                  onClick={(e: any) => {
                                    setJumlahBayar(adm);
                                    setJenisBayar(e.target.value);
                                  }}
                                  className={
                                    jumlahBayar == adm
                                      ? `bg-green-100 p-2 rounded-md`
                                      : `bg-stone-100 p-2 rounded-md`
                                  }
                                >
                                  Full ({rupiah.format(adm)})
                                </option>
                              </div>
                            )}
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {stateRegis?.error?.jenisBayar}
                              </p>
                            </div>
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {stateRegis?.error?.harga}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Metode Pembayaran :
                            </p>
                            <input
                              type="text"
                              name="metodeBayar"
                              className="hidden"
                              defaultValue={metode}
                            />
                            {/* <div className="grid grid-cols-2 gap-2 m-4  text-sm">
                          <option
                            value={`cash`}
                            onClick={(e: any) => setMetodePay(e.target.value)}
                            className={
                              metodePay === "cash"
                                ? `bg-green-100 p-2 rounded-md`
                                : `bg-stone-100 p-2 rounded-md`
                            }
                          >
                            Cash
                          </option>
                          <option
                            value={`online`}
                            onClick={(e: any) => setMetodePay(e.target.value)}
                            className={
                              metodePay === "online"
                                ? `bg-green-100 p-2 rounded-md`
                                : `bg-stone-100 p-2 rounded-md`
                            }
                          >
                            Online
                          </option>
                        </div> */}
                            <div className="">
                              <p className="text-xs my-1 italic">
                                Silahkan pilih metode pembayaran anda.
                              </p>
                              <div className="flex justify-center my-4">
                                <option
                                  value="cash"
                                  className={`${
                                    metode === "cash"
                                      ? `bg-slate-400 text-white`
                                      : `bg-stone-100`
                                  } mx-1 py-2 px-8 rounded-md cursor-pointer`}
                                  onClick={(e: any) =>
                                    setMetode(e.target.value)
                                  }
                                >
                                  Cash
                                </option>
                                <option
                                  value="online"
                                  className={`${
                                    metode === "online"
                                      ? `bg-slate-400 text-white`
                                      : `bg-stone-100`
                                  } mx-1 py-2 px-8 rounded-md cursor-pointer`}
                                  onClick={(e: any) =>
                                    setMetode(e.target.value)
                                  }
                                >
                                  Online
                                </option>
                              </div>
                              <div className="">
                                {metode === "cash" && (
                                  <div className="">
                                    <p className="text-sm">
                                      Pembayaran dilakukan secara CASH dengan
                                      menyertakan barcode ID transaksi anda
                                      kepada panitia penyelenggara setelah anda
                                      melakukan checkout.
                                    </p>
                                    <p className="text-sm italic my-1 text-slate-500">
                                      Ket : Tidak dipungut biaya tambahan.
                                    </p>
                                  </div>
                                )}
                                {metode === "online" && (
                                  <div className="">
                                    <p className="text-sm">
                                      Pembayaran dilakukan secara NON CASH
                                      melalui layanan penyedia payment gateway.
                                    </p>
                                    <div className="my-3">
                                      <div
                                        className={
                                          qris.length > 0 ? `my-1` : `hidden`
                                        }
                                      >
                                        <p className="text-xs font-bold">
                                          Digital Payment
                                        </p>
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
                                      <div
                                        className={
                                          bank.length > 0 ? `my-1` : `hidden`
                                        }
                                      >
                                        <p className="text-xs font-bold">
                                          M-Banking
                                        </p>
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
                                      Ket : Harga di atas belum termasuk biaya
                                      layanan admin payment gate.
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {stateRegis?.error?.metodeBayar}
                              </p>
                            </div>
                          </div>
                          <input
                            type="text"
                            name="idUser"
                            className="hidden"
                            placeholder="Nama..."
                            defaultValue={user ? user.id : "no data"}
                          />
                          <input
                            type="text"
                            name="email"
                            className="hidden"
                            defaultValue={user ? user.email : "no data"}
                          />
                          <input
                            type="text"
                            name="idTeam"
                            className="hidden"
                            defaultValue={team ? team.id : "no data"}
                          />
                          <input
                            type="text"
                            name="nomorTanding"
                            className="hidden"
                            defaultValue={team ? team.nomorTanding : "no data"}
                          />
                          <input
                            type="number"
                            name="pajak"
                            className="hidden"
                            defaultValue={pajak}
                          />
                          <input
                            type="number"
                            name="disc"
                            className="hidden"
                            defaultValue={disc}
                          />
                          <div className="mb-4 pt-4">
                            <div className="" onClick={() => debounceSave()}>
                              <SubmitButtonRegis label="bayar" />
                            </div>
                          </div>
                        </form>
                      ) : (
                        <></>
                      )}
                      {bayar ? (
                        <div
                          onClick={() => setBayar(!bayar)}
                          className="shadow-md mx-4 mb-6 p-3 flex items-center justify-center rounded-md border-t cursor-pointer"
                        >
                          <div className="mr-2">Close</div>
                          <FiArrowUp className="opacity-50" />
                        </div>
                      ) : (
                        <div
                          onClick={() => setBayar(!bayar)}
                          className="shadow-md mx-4 mb-6 p-3 flex items-center justify-center bg-slate-800 text-white rounded-md border-t cursor-pointer"
                        >
                          <div className="mr-2">Bayar</div>
                          <FiArrowDown className="opacity-50" />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="m-4">
                <div className="font-bold border-b">Files</div>
                <div className="text-sm mx-4 my-2 py-2">
                  <div className="flex justify-between my-2">
                    <div className="flex tracking-wide">
                      <p className="bg-stone-100">Surat Undangan Peserta</p>
                    </div>
                    {team?.suratPengantar === "" ||
                    team?.suratPengantar === "/dokumen.jpg" ? (
                      <div className="italic">no data</div>
                    ) : (
                      <div className="">
                        <button
                          className={`${downLoading === team?.keySuratPengantar ? `opacity-50 italic` : ``} bg-slate-800 px-8 py-1 rounded-md text-white`}
                          onClick={() => {
                            setImgDown(team?.keySuratPengantar || "");
                            setNameFile(
                              `Surat Undangan Peserta - ${team?.namaSekolah}`,
                            );
                            setDownLoading(team?.keySuratPengantar || "");
                          }}
                        >
                          {downLoading === team?.keySuratPengantar
                            ? `Downloading...`
                            : `Download`}
                        </button>
                      </div>
                    )}
                  </div>
                  {regulasi.map((item: dokumen, no: any) => (
                    <div className="flex justify-between my-2" key={item.id}>
                      <div className="flex tracking-wide">
                        <Link href={`/matches/regulation/${item.id}`}>
                          <p className="">{item.title}</p>
                        </Link>
                      </div>
                      <button
                        className={`${downLoading === item.keyFilePdf ? `opacity-50 italic` : ``} bg-slate-800 px-8 py-1 rounded-md text-white`}
                        onClick={() => {
                          setImgDown(item.keyFilePdf || "");
                          setNameFile(`${item.title}`);
                          setDownLoading(item.keyFilePdf);
                        }}
                      >
                        {downLoading === item.keyFilePdf
                          ? `Downloading...`
                          : `Download`}
                      </button>
                    </div>
                  ))}
                  {form.map((item: dokumen, no: any) => (
                    <div className="flex justify-between my-2" key={item.id}>
                      <div className="flex tracking-wide">
                        <Link href={`/matches/regulation/${item.id}`}>
                          <p className="">{item.title}</p>
                        </Link>
                      </div>
                      <button
                        className={`${downLoading === item.keyFilePdf ? `opacity-50 italic` : ``} bg-slate-800 px-8 py-1 rounded-md text-white`}
                        onClick={() => {
                          setImgDown(item.keyFilePdf || "");
                          setNameFile(`${item.title}`);
                          setDownLoading(item.keyFilePdf);
                        }}
                      >
                        {downLoading === item.keyFilePdf
                          ? `Downloading...`
                          : `Download`}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="m-4">
                {info.map((item: infoRegis) => (
                  <div className="" key={item.id}>
                    <div className="font-bold border-b mb-2">{item.title}</div>
                    <div className="text-sm">
                      <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="my-3">
                <div
                  className={`${paymentTutorial.length > 0 ? `font-bold border-b text-center` : `hidden`}`}
                >
                  Payment Tutorial
                </div>
                <div className="grid grid-cols-1 mx-6 laptop:grid-cols-2 laptop:gap-5">
                  {paymentTutorial.map((item: youtube) => (
                    <div className="" key={item.id}>
                      <iframe
                        className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                        width="560"
                        height="290"
                        src={item.kode}
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                        allowFullScreen
                      ></iframe>
                    </div>
                  ))}
                </div>
              </div>
              <div className="my-3">
                <div
                  className={`${formulir.length > 0 ? `font-bold border-b text-center` : `hidden`}`}
                >
                  Formilir Tutorial
                </div>
                <div className="grid grid-cols-1 mx-6 laptop:grid-cols-2 laptop:gap-5">
                  {formulir.map((item: youtube) => (
                    <div className="" key={item.id}>
                      <iframe
                        className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                        width="560"
                        height="290"
                        src={item.kode}
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                        allowFullScreen
                      ></iframe>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {landing === "team" && (
            <div className="laptop:flex">
              <div className="laptop:mx-10 laptop:w-[50%]">
                <div aria-live="polite" aria-atomic="true">
                  {state?.message === "success" && (
                    <div className="text-center">
                      <br />
                      <br />
                      <br />
                      <p className="text-sm text-green-600 mt-2">
                        Data Berhasil Tersimpan. Silahkan Klik Refresh.
                      </p>
                      <button className="bg-slate-200 p-1 rounded-sm mt-2">
                        <a href="">Refresh</a>
                      </button>
                      <br />
                      <br />
                      <br />
                    </div>
                  )}
                </div>
                <div
                  className={state?.message === "success" ? `hidden` : `m-4`}
                >
                  <div className="border-b mb-2 flex justify-between items-center p-2">
                    <div className="font-bold">Team Profile</div>
                    <div
                      onClick={() => {
                        setEditTeamBtn(!editTeamBtn);
                        setNamaTim(team?.namaTim || "");
                        setAlamatTim(team?.alamat || "");
                        setJulukan(team?.julukan || "");
                        setNamaSupporter(team?.namaSuporter || "");
                      }}
                      className={
                        editTeamBtn
                          ? `hidden`
                          : `bg-sky-500 py-1 px-4 rounded-md text-white cursor-pointer`
                      }
                    >
                      Edit
                    </div>
                  </div>
                  {editTeamBtn ? (
                    <div className="mx-4 my-2">
                      <div
                        className={state?.message === "success" ? `hidden` : ``}
                      >
                        <form action={formActionTeam}>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Nama Tim :
                            </p>
                            <input
                              type="text"
                              name="namaTim"
                              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                              placeholder="Nama Tim..."
                              onChange={(e: any) => setNamaTim(e.target.value)}
                              value={namaTim}
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.namaTim}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Alamat :
                            </p>
                            <input
                              type="text"
                              name="alamat"
                              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                              placeholder="Alamat..."
                              onChange={(e: any) =>
                                setAlamatTim(e.target.value)
                              }
                              value={alamatTim}
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.alamat}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Julukan :
                            </p>
                            <input
                              type="text"
                              name="julukan"
                              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                              placeholder="Julukan..."
                              onChange={(e: any) => setJulukan(e.target.value)}
                              value={julukan}
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.julukan}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Nama Suporter :
                            </p>
                            <input
                              type="text"
                              name="namaSuporter"
                              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                              placeholder="Nama Suporter..."
                              onChange={(e: any) =>
                                setNamaSupporter(e.target.value)
                              }
                              value={namaSupporter}
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.namaSuporter}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Surat Ijin Kepala Sekolah :
                            </p>
                            <input
                              type="file"
                              name="suratIjin"
                              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.suratIjin}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Surat Pernyataan Tim :
                            </p>
                            <input
                              type="file"
                              name="suratPernyataan"
                              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.suratPernyataan}
                              </p>
                            </div>
                          </div>
                          <div className="mb-4 pt-2">
                            <p className="text-xs font-bold text-slate-500 italic">
                              Jersey Tim Utama :
                            </p>
                            <input
                              type="file"
                              name="jersey"
                              className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                            />
                            <div aria-live="polite" aria-atomic="true">
                              <p className="text-sm text-red-500 mt-2">
                                {state?.error?.jersey}
                              </p>
                            </div>
                          </div>
                          <p className="text-sm italic my-2 text-center">
                            File JPG / PNG max. size 1 MB
                          </p>
                          <div className="pt-4">
                            <div className="" onClick={() => debounceSave()}>
                              <SubmitButtonRegis label="editTeam" />
                            </div>
                          </div>
                        </form>
                        <div
                          onClick={() => setEditTeamBtn(!editTeamBtn)}
                          className={
                            editTeamBtn
                              ? `bg-stone-200 py-2 px-4 rounded-md text-center my-4 cursor-pointer mb-4`
                              : `hidden`
                          }
                        >
                          Close
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mx-4 my-2">
                      <div className="mb-2 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Tim Sekolah :
                        </p>
                        <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                          {team?.namaSekolah}
                        </div>
                      </div>
                      <div className="mb-2 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Category :
                        </p>
                        <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                          {team?.nomorTanding}
                        </div>
                      </div>
                      <div className="mb-2 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Nama Tim :
                        </p>
                        <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                          {team?.namaTim}
                        </div>
                      </div>
                      <div className="mb-2 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Alamat :
                        </p>
                        <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                          {team?.alamat}
                        </div>
                      </div>
                      <div className="mb-2 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Julukan :
                        </p>
                        <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                          {team?.julukan}
                        </div>
                      </div>
                      <div className="mb-2 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Nama Suporter :
                        </p>
                        <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                          {team?.namaSuporter}
                        </div>
                      </div>
                      <div className="mb-2 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Surat Ijin Kepala Sekolah :
                        </p>
                        {team?.suratIjin === "/dokumen.jpg" ? (
                          <div className="">
                            <p className="italic text-sm">Belum Upload</p>
                          </div>
                        ) : (
                          <div
                            className="my-1"
                            onClick={() => setViewDok(team?.keySuratIjin || "")}
                          >
                            <DocEvent
                              src={team ? team.keySuratIjin : "/dokumen.jpg"}
                              alt="suratIjin"
                              width={100}
                              height={100}
                              myClass="w-[100px] m-2"
                            />
                          </div>
                        )}
                      </div>
                      <div className="mb-4 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Surat Pernyataan Tim :
                        </p>
                        {team?.suratPernyataan === "/dokumen.jpg" ? (
                          <div className="">
                            <p className="italic text-sm">Belum Upload</p>
                          </div>
                        ) : (
                          <div
                            className="my-1"
                            onClick={() =>
                              setViewDok(team?.keySuratPernyataan || "")
                            }
                          >
                            <DocEvent
                              src={
                                team ? team.keySuratPernyataan : "/dokumen.jpg"
                              }
                              alt="suratPernyataan"
                              width={100}
                              height={100}
                              myClass="w-[100px] m-2"
                            />
                          </div>
                        )}
                      </div>
                      <div className="mb-4 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Jersey Utama Tim :
                        </p>
                        {team?.jersey === "/jersey.jpg" ? (
                          <div className="">
                            <p className="italic text-sm">Belum Upload</p>
                          </div>
                        ) : (
                          <div
                            className="my-1"
                            onClick={() => setView(team?.keyJersey || "")}
                          >
                            <ImageEvent
                              src={team ? team.keyJersey : "/user.jpg"}
                              alt="jersey"
                              width={100}
                              height={100}
                              myClass="w-[100px] m-2"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {landing === "pemain" && (
            <div className="">
              <div className="flex bg-slate-100 text-sm m-4 items-center p-2 rounded-xl">
                <div className="w-[75%]">
                  <div className="mb-1">
                    <div className="text-slate-500 font-bold text-xs">
                      # Team
                    </div>
                    <div className="text-black font-bold tracking-wide">
                      {team?.namaSekolah}
                    </div>
                  </div>
                  <div className="mb-2">
                    <div className="text-slate-400 font-bold text-xs italic">
                      ( {team?.nomorTanding} )
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="">
                    <Image
                      src={team ? team.logo : "/user.jpg"}
                      alt=""
                      width={70}
                      height={70}
                    />
                  </div>
                </div>
              </div>
              <ListPemain idTeam={idTeam || ""} />
            </div>
          )}
        </div>
      </div>
      <div
        className={`${
          view !== ""
            ? `top-0 ease-out opacity-100`
            : `left-[-100%] ease-out opacity-0`
        } bg-stone-500/90 fixed w-screen laptop:w-[100%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="laptop:mx-[25%]">
          <div className="flex justify-start mx-4 my-10">
            <button
              onClick={() => {
                setView("");
              }}
              className="active:bg-blue-200 font-bold text-white rounded-md cursor-pointer"
            >
              <TfiClose size={30} />
            </button>
          </div>
          <div className="flex items-center my-10">
            <div className="w-full">
              <div className="flex justify-center">
                <ImageEvent
                  src={view || "/user.jpg"}
                  alt="gambar"
                  width={330}
                  height={330}
                  myClass="w-[100%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          viewDok !== ""
            ? `top-0 ease-out opacity-100`
            : `left-[-100%] ease-out opacity-0`
        } bg-stone-500/90 fixed w-screen laptop:w-[100%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="laptop:mx-[25%]">
          <div className="flex justify-start mx-4 my-10">
            <button
              onClick={() => {
                setViewDok("");
              }}
              className="active:bg-blue-200 font-bold text-white rounded-md cursor-pointer"
            >
              <TfiClose size={30} />
            </button>
          </div>
          <div className="flex items-center my-10">
            <div className="w-full">
              <div className="flex justify-center">
                <DocEvent
                  src={viewDok || "/dokumen.jpg"}
                  alt="gambar"
                  width={330}
                  height={330}
                  myClass="w-[100%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
