"use client";
import type {
  kategoriTiket,
  nomorSeat,
  ticket,
  venueTiket,
} from "@prisma/client";
import React, { useEffect, useState } from "react";
import { CgOptions } from "react-icons/cg";
import { IoMdClose } from "react-icons/io";
import Image from "next/image";
import { useFormState } from "react-dom";
import { updateDataTicket } from "./actions";
import { SubmitButton } from "./button";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Props {
  ticket: ticket;
}

const SetSeat = ({ ticket }: Props) => {
  const [klik, setKlik] = useState(false);
  const [seat, SetSeat] = useState<nomorSeat[]>([]);
  const [venue, setVenue] = useState<venueTiket>();
  const [catTiket, setCatTiket] = useState<kategoriTiket>();

  const [idNomorSeat, setIdNomorSeat] = useState("");
  const [state, formAction] = useFormState(
    updateDataTicket.bind(null, ticket.id),
    null,
  );

  const { debounce } = useDebounce();
  const offKlik = () => {
    setKlik(!klik);
  };
  const klikBack = debounce(offKlik, 3000);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        SetSeat(data.seat);
        setVenue(data.venue);
        setCatTiket(data.catTiket);
      });
  };
  const router = useRouter();
  if (state?.message === "success") {
    router.push(
      `/ticket/identity/user?id=${ticket.idTransaksi}&kategori=${ticket.idKategoriTiket}`,
    );
  }

  useEffect(() => {
    fetching(`/api/tickets/seat?search=${ticket.idKategoriTiket}`);
  }, [klik]);

  return (
    <div className="">
      <div className="flex py-2 justify-around items-center mt-4 cursor-pointer">
        <div
          onClick={() => setKlik(!klik)}
          className="flex w-[80%] justify-between border border-slate-300 rounded-md px-3 py-1"
        >
          <div className="tracking-wider font-bold">Pilih Seat</div>
          <CgOptions className="" size={20} />
        </div>
      </div>
      <div
        className={`${
          klik ? `top-0 ease-out` : `-top-[150%] ease-out`
        } bg-stone-500/80 fixed laptop:w-[80%] h-screen z-50 duration-300 delay-300`}
      >
        <div className="mt-10 bg-white p-4 rounded-xl min-h-[80%]">
          <div className="flex justify-between">
            <button
              onClick={() => {
                setKlik(!klik);
              }}
              className="font-bold text-stone-700 rounded-md cursor-pointer"
            >
              <IoMdClose size={20} />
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
                        } cursor-pointer rounded-md`}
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
                      <div className="bg-stone-100 rounded-md">
                        <div className="text-xs text-center opacity-40">
                          <div className="">{item.title}</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <form action={formAction} className="h-[30%]">
              <input
                type="text"
                name="idNomorSeat"
                className="hidden"
                defaultValue={idNomorSeat}
              />
              {/* <div aria-live="polite" aria-atomic="true">
                <p className="text-sm text-red-500 mt-2">{state?.message}</p>
              </div> */}
              <div className="mb-4 pt-4" onClick={() => klikBack()}>
                <SubmitButton label="update" />
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="text-center">
        {state?.message === "success" && (
          <p className="text-green-500 text-sm">Seat number saved.</p>
        )}
        {state?.message === "gagal" && (
          <p className="text-red-500 text-sm">
            Nomor Kursi Tidak Tersedia. Silahkan Refresh Page.
          </p>
        )}
      </div>
    </div>
  );
};

export default SetSeat;
