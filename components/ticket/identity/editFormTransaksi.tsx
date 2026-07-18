"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/ticket/identity/button";
import { gambar, tokenDiskon, transaksi } from "@prisma/client";
import { cekDiskon, updateDataTransaksi } from "./actions";
import { useEffect, useState } from "react";
import Image from "next/image";
import { rupiah } from "@/components/pageComponent/intl/intl";

interface Props {
  data: transaksi | undefined;
  idUser: string | undefined;
  isPajak: string | undefined;
}

const CreateFormTransaksi = ({ data, idUser, isPajak }: Props) => {
  const [state, formAction] = useFormState(
    updateDataTransaksi.bind(null, data ? data.id : ""),
    null,
  );
  const [stateDiskon, formActionDiskon] = useFormState(
    cekDiskon.bind(null, idUser || ""),
    null,
  );
  const [payment, setPaymant] = useState<gambar[]>([]);
  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setPaymant(data.gambar);
      });
  };
  const qris = payment.filter((item) => item.title === "qris");
  const bank = payment.filter((item) => item.title === "bank");
  const [metode, setMetode] = useState("");

  const [pajak, setPajak] = useState(0);

  console.log(pajak);

  const disc = data?.disc || 0;
  const subTotal = (data ? data.total : 0) - disc;

  const total = (data ? data.total : 0) - disc + pajak;

  useEffect(() => {
    fetching(`/api/gateway/paymentBank?id=payment`);
  }, []);
  useEffect(() => {
    if (isPajak === "yes") {
      setPajak(subTotal * 0.11);
    } else {
      setPajak(0);
    }
  }, [isPajak]);

  //

  return (
    <div className="">
      <div className="p-4">
        <div className="text-sm mx-2 my-1 font-bold italic">
          # Kupon Discount :
        </div>
        <form action={formActionDiskon}>
          <div className="flex">
            <input
              type="text"
              name="idTransaksi"
              className="hidden"
              defaultValue={data?.id}
            />
            <input
              type="text"
              name="token"
              className="py-2 px-4 text-sm rounded-md border border-gray-400 w-full"
              placeholder="Masukan Kupon Jika Punya..."
            />
            <input
              type="text"
              name="subTotal"
              className="hidden"
              defaultValue={data?.total}
            />
            <button
              className="bg-slate-500 rounded-lg p-2 mx-2 text-white text-sm"
              type="submit"
            >
              Apply
            </button>
          </div>
        </form>
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-slate-700 mt-2 italic">
            {stateDiskon?.message}
          </p>
        </div>
      </div>
      <div className="mx-4 my-2">
        <div className="p-1 text-sm">
          <div className="flex justify-between items-center">
            <p className="text-slate-600">Jumlah Harga Produk :</p>
            <p className="">{rupiah.format(data?.total || 0)}</p>
          </div>
          <div className="flex justify-between items-center border-b mb-2 pb-2">
            <p className="italic text-slate-600">Disc :</p>
            <p className="">-( {rupiah.format(data?.disc || 0)} )</p>
          </div>
          <div
            className={
              isPajak === "yes" ? `flex justify-between items-center` : `hidden`
            }
          >
            <p className="text-slate-600">Sub Total :</p>
            <p className="">{rupiah.format(subTotal)}</p>
          </div>
          <div
            className={
              isPajak === "yes" ? `flex justify-between items-center` : `hidden`
            }
          >
            <p className="text-slate-600">Pajak PPN ( 11% ) :</p>
            <p className="italic text-slate-400">{rupiah.format(pajak)}</p>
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
        <p className="text-sm text-red-500 mx-4 my-2">{state?.message}</p>
      </div>
      <form action={formAction} className={idUser === "" ? `hidden` : ``}>
        <div className="mx-4 my-2">
          <div className="flex p-1 font-bold border-b">
            <div className="">2.</div>
            <div className="mx-2">Your Information</div>
          </div>

          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Nama :</p>
            <input
              type="text"
              name="nama"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama Lengkap..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.nama}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">Email :</p>
            <input
              type="text"
              name="email"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="email..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.email}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <p className="text-sm p-1">No Telp / WA :</p>
            <input
              type="text"
              name="noTelp"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="No Telp..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.noTelp}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <div className="flex p-1 font-bold border-b">
              <div className="">3.</div>
              <div className="mx-2">Payment Method</div>
            </div>
            <p className="text-xs my-1 italic">
              Silahkan pilih metode pembayaran anda :
            </p>
            <div className="flex justify-center my-4">
              <option
                value="cash"
                className={`${
                  metode === "cash" ? `bg-slate-400 text-white` : `bg-stone-100`
                } mx-1 py-2 px-8 rounded-md cursor-pointer`}
                onClick={(e: any) => setMetode(e.target.value)}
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
                onClick={(e: any) => setMetode(e.target.value)}
              >
                Online
              </option>
            </div>
            <div className="">
              {metode === "cash" && (
                <div className="">
                  <p className="text-sm">
                    Pembayaran dilakukan secara CASH dengan menyertakan barcode
                    ID transaksi anda kepada panitia penyelenggara (Ticketing
                    Offline) setelah anda melakukan checkout.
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
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </div>
        <input
          type="text"
          name="pajak"
          className="hidden"
          value={pajak}
          readOnly
        />
        <input
          type="text"
          name="disc"
          className="hidden"
          value={disc}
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
          defaultValue={metode}
        />
      </form>
    </div>
  );
};

export default CreateFormTransaksi;
