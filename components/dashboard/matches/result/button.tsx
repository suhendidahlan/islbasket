"use client";
import { useFormState, useFormStatus } from "react-dom";
import { clsx } from "clsx";
import Link from "next/link";
import {
  deleteDataFouls,
  deleteDataRedCard,
  deleteDataScorer,
  deleteDataYellowCard,
} from "@/components/dashboard/matches/result/actions";
import { TiDelete } from "react-icons/ti";
import { IoAddCircleOutline } from "react-icons/io5";

//SCORER

export const DeleteButtonScorer = ({
  id,
  idTeamA,
  idTeamB,
}: {
  id: string;
  idTeamA: string;
  idTeamB: string;
}) => {
  const [state, formAction] = useFormState(
    deleteDataScorer.bind(null, id),
    null,
  );
  return (
    <form action={formAction} className="">
      <input
        type="text"
        name="idTeamA"
        className="hidden"
        defaultValue={idTeamA}
      />
      <input
        type="text"
        name="idTeamB"
        className="hidden"
        defaultValue={idTeamB}
      />
      <DeleteBtn />
    </form>
  );
};

// DELETE YELLOW

export const DeleteButtonYellowCard = ({ id }: { id: string }) => {
  const deleteImageWithId = deleteDataYellowCard.bind(null, id);
  return (
    <form action={deleteImageWithId} className="">
      <DeleteBtn />
    </form>
  );
};

// DELETE RED

export const DeleteButtonRedCard = ({ id }: { id: string }) => {
  const deleteImageWithId = deleteDataRedCard.bind(null, id);
  return (
    <form action={deleteImageWithId} className="">
      <DeleteBtn />
    </form>
  );
};

// DELETE FOULS

export const DeleteButtonFouls = ({ id }: { id: string }) => {
  const deleteImageWithId = deleteDataFouls.bind(null, id);
  return (
    <form action={deleteImageWithId} className="">
      <DeleteBtn />
    </form>
  );
};

const DeleteBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Deleting..." : <TiDelete className="opacity-50" size={20} />}
    </button>
  );
};
