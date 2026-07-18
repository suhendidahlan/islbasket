"use client";
import { useFormState } from "react-dom";
import { storeData } from "@/components/ticket/id/actions";
import { SubmitButton } from "@/components/ticket/id/button";
import { kategoriTiket, nomorSeat } from "@prisma/client";
import { useEffect, useState } from "react";
import { rupiah } from "@/components/pageComponent/intl/intl";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";

interface Props {
  data: kategoriTiket[];
  idUser: string | undefined;
  idPertandingan: string | undefined;
}

const CreateForm = ({ data, idUser, idPertandingan }: Props) => {
  const [state, formAction] = useFormState(storeData, null);
  //
  const [cat, setCat] = useState("");

  const [qty, setQty] = useState(1);
  function handleTambahQty() {
    if (qty < 3) {
      setQty(qty + 1);
    }
  }
  function handleKurangQty() {
    if (qty > 1) {
      setQty(qty - 1);
    } else {
      setQty(1);
    }
  }
  //
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submit, setSubmit] = useState("");
  const [res, setRes] = useState("");
  const [idTransAwal, setIdTransAwal] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchTicket = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          email,
          password,
          idKategori: cat,
          qty,
          idPertandingan,
        }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRes(data.res);
          setIdTransAwal(data.idTransAwal);
          setSubmit("");
          setLoading(false);
        });
    };
    if (submit !== "") {
      fetchTicket(`/api/tickets/id/orderNonUser`);
    }
  }, [submit]);

  const router = useRouter();
  useEffect(() => {
    if (res === "success") {
      redirect(
        `/ticket/identity/nonUser?id=${idTransAwal}&kategori=${cat}&idPertandingan=${idPertandingan}`,
      );
    }
  }, [res]);

  return (
    <div className="m-2">
      <div className="p-2">
        <form action={formAction}>
          <input
            type="text"
            name="idUser"
            className="hidden"
            defaultValue={idUser}
          />
          <input
            type="text"
            name="idPertandingan"
            className="hidden"
            defaultValue={idPertandingan}
          />
          <input
            type="text"
            name="idKategoriTiket"
            className="hidden"
            value={cat}
            readOnly
          />
          <div className="text-[12px] italic">Choose Ticket Category :</div>
          <div className="my-2">
            <div className="grid grid-cols-2 gap-2">
              {data.map((item: kategoriTiket) => (
                <div
                  onClick={() => {
                    if (cat === item.id) {
                      setCat("");
                    } else {
                      setCat(item.id);
                    }
                  }}
                  className={`${cat === item.id ? `bg-slate-700 text-white` : ``} text-center shadow-md my-1 text-md border-[1px] border-stone-500 p-2 rounded-xl cursor-pointer`}
                  key={item.id}
                >
                  <div className="mx-1">{item.title}</div>
                  <div className="mx-1">{rupiah.format(item.harga)}</div>
                </div>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.idKategoriTiket}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-around p-2 border rounded-xl">
            <p className="flex items-center p-3 text-sm">Qty:</p>
            <p
              className="active:bg-blue-200 flex items-center font-bold p-3 rounded-lg cursor-pointer"
              onClick={handleKurangQty}
            >
              -
            </p>
            <input
              type="text"
              name="jumlah"
              readOnly
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-1/4 text-center bg-stone-100 p-2 rounded-md font-bold"
            />
            <p
              className="active:bg-blue-200 flex items-center font-bold p-3 rounded-lg cursor-pointer"
              onClick={handleTambahQty}
            >
              +
            </p>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.message}</p>
          </div>
          <div className={`mb-4 pt-4 ${!idUser ? `hidden` : ``}`}>
            <SubmitButton label="upload" />
          </div>
        </form>
      </div>
      {!idUser ? (
        <div className={`my-4 mx-8 ${cat === "" ? `hidden` : ``}`}>
          <div className="mb-4 pt-2">
            <p className="p-1">Nama :</p>
            <input
              type="text"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama..."
              onChange={(e: any) => setNama(e.target.value)}
            />
          </div>
          <div className="mb-4 pt-2">
            <p className="p-1">Email :</p>
            <input
              type="text"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Email..."
              onChange={(e: any) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-4 pt-2">
            <p className="p-1">Password / Kode Akses :</p>
            <input
              type="text"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Password / Kode Akses..."
              onChange={(e: any) => setPassword(e.target.value)}
            />
            <p className="text-xs italic my-6">
              Masukan password yang sulit ditebak. Email dan password ini
              digunakan untuk mengakses ticket online anda.
            </p>
          </div>
          <div
            className={`${nama !== "" && email !== "" && password !== "" ? `` : `opacity-50`} shadow-md tracking-[4px] mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2`}
            onClick={() => {
              if (nama !== "" && email !== "" && password !== "") {
                setSubmit("submit");
                setLoading(true);
              } else {
                setSubmit("");
                setLoading(false);
              }
            }}
          >
            {loading == true ? `PROCESSING...` : `CHECKOUT NOW`}
          </div>
        </div>
      ) : (
        <></>
      )}
      <div
        className={`mx-4 mb-4 my-10 ${idUser || cat !== "" ? `hidden` : ``}`}
      >
        <div className={`${cat !== "" ? `hidden` : ``}`}>
          <div className="text-[14px]">
            <p className="font-bold">Note :</p>
            <p className="text-justify">
              Gunakan Akun ISL ID agar transaksi anda lebih aman dan efisien.
            </p>
          </div>
          <div className="mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2">
            <Link href={`/login`} className="tracking-[4px]">
              LOGIN / REGISTER
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateForm;
