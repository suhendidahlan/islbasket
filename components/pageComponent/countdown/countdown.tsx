"use client";
import { transaksi } from "@prisma/client";
import { useEffect, useState } from "react";

interface Props {
  data: transaksi;
}

const Countdown = ({ data }: Props) => {
  const [partyTime, setPartyTime] = useState(false);
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const create = new Date(data.createdAt);
    const target = create.setHours(create.getHours() + 2);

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

  return (
    <div className="">
      {partyTime ? (
        <>
          <h1>Time is Out</h1>
        </>
      ) : (
        <div className="">
          <div className="">Days : {days}</div>
          <div className="">Hour : {hours}</div>
          <div className="">Minutes : {minutes}</div>
          <div className="">Second : {seconds}</div>
        </div>
      )}
    </div>
  );
};

export default Countdown;
