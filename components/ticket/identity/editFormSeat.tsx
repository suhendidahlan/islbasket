"use client";
import { useFormState } from "react-dom";
import { updateDataTicket } from "@/components/ticket/identity/actions";
import { SubmitButton } from "@/components/ticket/identity/button";
import { nomorSeat, ticket, transaksi, venueTiket } from "@prisma/client";
import { useState } from "react";

interface Props {
  seatList: nomorSeat[];
  ticket: ticket;
}

const CreateFormSeat = ({ seatList, ticket }: Props) => {
  const [state, formAction] = useFormState(
    updateDataTicket.bind(null, ticket.id),
    null
  );
  const [idNomorSeat, setIdNomorSeat] = useState(ticket.idSeat);

  return (
    <div className="flex items-center justify-center">
      <div className="m-2">
        <div className="grid grid-cols-4 gap-1 my-2">
          {seatList.map((item: nomorSeat, no: any) => (
            <div className="bg-sky-500" key={item.id}>
              <div className="flex text-xs">
                <div className="p-1">{no + 1}</div>
                <div className="p-1 w-full font-bold">{item.title}</div>
                <input
                  type="radio"
                  name="seat"
                  value={item.id}
                  onChange={(e: any) => setIdNomorSeat(e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
        <form action={formAction}>
          <input
            type="text"
            name="idNomorSeat"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            value={idNomorSeat}
          />
          <div className="mb-4 pt-4">
            <SubmitButton label="update" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFormSeat;
