"use client";
import { useFormStatus } from "react-dom";
import { RiDeleteBinLine } from "react-icons/ri";
import { deleteDataYoutube } from "./actions";

export const DeleteButtonYoutube = ({ id }: { id: string }) => {
  const deleteImageWithId = deleteDataYoutube.bind(null, id);
  return (
    <form
      action={deleteImageWithId}
      className="text-sm bg-gray-50 rounded-br-md w-full hover:bg-gray-100 text-center"
    >
      <DeleteBtn />
    </form>
  );
};

const DeleteBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? (
        "Deleting..."
      ) : (
        <RiDeleteBinLine size={20} className="text-stone-500" />
      )}
    </button>
  );
};
