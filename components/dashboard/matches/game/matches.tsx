import { pertandingan } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FiArrowRight, FiEdit3 } from "react-icons/fi";
import { BgNomorTanding, DeleteButtonPertandingan } from "./button";
import ListMatchesSetUp from "./listMatches";
import { getDataNoTandingById } from "../../competition/nomorTanding/data";

interface Props {
  matches: pertandingan[];
}

const MatchesList = ({ matches }: Props) => {
  return (
    <div className="">
      {matches.map(async (item: pertandingan) => {
        const noTandingWarna = await getDataNoTandingById(item.idNomorTanding);
        return (
          <div className="" key={item.id}>
            <ListMatchesSetUp
              item={item}
              bgWarna={noTandingWarna?.warna}
              text={noTandingWarna?.textColor}
            />
          </div>
        );
      })}
    </div>
  );
};

export default MatchesList;
