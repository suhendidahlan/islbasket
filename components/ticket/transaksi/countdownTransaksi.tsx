"use client";
import { transaksi } from "@prisma/client";
import { useEffect, useState } from "react";

interface Props {
  data: transaksi;
}

const CountdownTransaksi = ({ data }: Props) => {
  const [partyTime, setPartyTime] = useState(false);
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const timeOut = async (url: string) => {
    await fetch(url);
  };

  useEffect(() => {
    const create = new Date(data.createdAt);
    const target = create.setHours(create.getHours() + 10);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = target - now.getTime();

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      setDays(d);

      const h = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      setHours(h);

      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      setMinutes(m);

      const s = Math.floor((difference % (1000 * 60)) / 1000);
      setSeconds(s);

      if (d <= 0 && h <= 0 && m <= 0 && s <= 0) {
        setPartyTime(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (partyTime == true) {
      if (data.statusBayar === "Menunggu Pembayaran") {
        timeOut(`/api/tickets/transaksiOut?search=${data.id}`);
      }
    }
  }, [partyTime]);

  return (
    <div className="">
      {data.statusBayar === "Menunggu Pembayaran" ? (
        <div className="">
          {partyTime ? (
            <>
              <h1>Time is Out</h1>
            </>
          ) : (
            <div className="flex justify-center text-xs">
              <div className="mr-2 italic">Payment expired at.</div>
              <div className={days <= 0 ? `hidden` : `flex mx-1`}>
                <p>{days}</p>
                <p>Hari</p>
              </div>
              <div className="flex">
                <p>{hours}</p>
                <p className="mx-1">:</p>
                <p>{minutes}</p>
                <p className="mx-1">:</p>
                <p>{seconds}</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default CountdownTransaksi;
