"use client";
import { useFormState } from "react-dom";
import type { nilaiSup, User } from "@prisma/client";
import { storeDataKVote } from "@/components/supporter/vote/actions";
import { SubmitButton } from "@/components/supporter/vote/button";

import React from "react";

const KVoteForm = ({
  peserta,
  idUser,
}: {
  peserta: [nilaiSup];
  idUser: string | undefined;
}) => {
  const [state, formAction] = useFormState(storeDataKVote, null);
  return (
    <div className="m-4">
      <form action={formAction}>
        <input type="text" className="hidden" name="idUser" value={idUser} />
        <div className="m-2">
          <p>Pilihan 1 :</p>
          <select name="pilihan1">
            {peserta.map((item: nilaiSup) => (
              <option value={item.id} key={item.id}>
                {item.namaTim} ( {item.sekolah} )
              </option>
            ))}
          </select>
        </div>
        <div className="m-2">
          <p>Pilihan 2 :</p>
          <select name="pilihan2">
            {peserta.map((item: nilaiSup) => (
              <option value={item.id} key={item.id}>
                {item.namaTim} ( {item.sekolah} )
              </option>
            ))}
          </select>
        </div>
        <div className="m-2">
          <p>Pilihan 3 :</p>
          <select name="pilihan3">
            {peserta.map((item: nilaiSup) => (
              <option value={item.id} key={item.id}>
                {item.namaTim} ( {item.sekolah} )
              </option>
            ))}
          </select>
        </div>
        <div className="mb-4 pt-4">
          <SubmitButton label="upload" />
        </div>
      </form>
    </div>
  );
};

export default KVoteForm;
