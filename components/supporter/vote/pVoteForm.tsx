"use client";
import { useFormState } from "react-dom";
import type { nilaiSup, User } from "@prisma/client";
import { storeDataPVote } from "@/components/supporter/vote/actions";
import { SubmitButton } from "@/components/supporter/vote/button";

import React from "react";

const PVoteForm = ({
  peserta,
  idUser,
}: {
  peserta: [nilaiSup];
  idUser: string | undefined;
}) => {
  const [state, formAction] = useFormState(storeDataPVote, null);
  return (
    <div className="m-4">
      <form action={formAction}>
        <input type="text" className="hidden" name="idUser" value={idUser} />
        <div className="">
          {peserta.map((item: nilaiSup, no: number) => (
            <div className="" key={item.id}>
              <input type="radio" name="vote" value={item.id} />
              <div className="">{item.namaTim}</div>
            </div>
          ))}
        </div>
        <div className="mb-4 pt-4">
          <SubmitButton label="upload" />
        </div>
      </form>
    </div>
  );
};

export default PVoteForm;
