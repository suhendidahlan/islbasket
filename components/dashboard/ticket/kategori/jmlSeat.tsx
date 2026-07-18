import React from "react";
import {
  getDataSeatByIdKategoriTiket,
  getDataSeatByIdKategoriTiketFalse,
  getDataSeatByIdKategoriTiketNonSeatFirst,
} from "../seat/data";
import { kategoriTiket, nomorSeat } from "@prisma/client";

const JumlahSeat = async ({ kategori }: { kategori: kategoriTiket }) => {
  let jmlSeat;
  let jmlSeatTerjual;
  if (kategori.seatCat === "seat") {
    const seat = await getDataSeatByIdKategoriTiket(kategori.id);
    const seatJual = await getDataSeatByIdKategoriTiketFalse(kategori.id);
    jmlSeat = seat.length;
    jmlSeatTerjual = seatJual.length;
  } else {
    const seatNon = await getDataSeatByIdKategoriTiketNonSeatFirst(kategori.id);
    jmlSeat = seatNon?.jmlNonSeatJual;
    jmlSeatTerjual = seatNon?.jmlNonSeatBeli;
  }
  return (
    <div className="">
      <div className="">Jumlah Seat : {jmlSeat}</div>
      <div className="">Booked : {jmlSeatTerjual}</div>
    </div>
  );
};

export default JumlahSeat;
