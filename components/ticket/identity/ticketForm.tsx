"use client";
import { ticket } from "@prisma/client";
import TiketForm2 from "./ticketForm2";

interface Props {
  ticket: ticket[];
}

const TiketForm = ({ ticket }: Props) => {
  return (
    <div className="">
      {ticket.map((item: ticket, no: any) => (
        <div className="" key={item.id}>
          <TiketForm2 data={item} />
        </div>
      ))}
    </div>
  );
};

export default TiketForm;
