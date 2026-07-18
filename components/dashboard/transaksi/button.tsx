"use client";
import { useFormStatus } from "react-dom";
import { RiDeleteBinLine } from "react-icons/ri";
import { deleteDataTransaksi } from "./actions";

export const DeleteButtonTransaksi = ({ id }: { id: string }) => {
  const deleteImageWithId = deleteDataTransaksi.bind(null, id);
  return (
    <form
      action={deleteImageWithId}
      className="border border-slate-300 rounded-md px-3 py-1 w-full text-center bg-stone-100 mx-2"
    >
      <DeleteBtn />
    </form>
  );
};

const DeleteBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Deleting..." : "Cancel"}
    </button>
  );
};
