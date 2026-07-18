import { pertandingan } from "@prisma/client";
import React from "react";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";
import ListMatchesSetUp from "./listMatches";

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
