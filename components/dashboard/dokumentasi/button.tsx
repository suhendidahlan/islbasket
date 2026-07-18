"use client";
import { useFormStatus } from "react-dom";
import { clsx } from "clsx";
import { RiDeleteBinLine } from "react-icons/ri";
import { deleteDataPemainDok, deleteDataVendor } from "./actions";

export const SubmitButton = ({ label }: { label: string }) => {
  const { pending } = useFormStatus();
  return (
    <button
      className={clsx(
        "bg-slate-800 text-white w-full font-medium py-2.5 px-6 text-base rounded-md hover:bg-slate-600",
        { "opacity-50 cursor-progress": pending },
      )}
      type="submit"
      disabled={pending}
    >
      {label === "upload" ? (
        <>{pending ? "Uploading..." : "Upload"}</>
      ) : (
        <>{pending ? "Updating..." : "Update"}</>
      )}
    </button>
  );
};

export const DeleteButtonVendor = ({ id }: { id: string }) => {
  const deleteImageWithId = deleteDataVendor.bind(null, id);
  return (
    <form
      action={deleteImageWithId}
      className="text-sm bg-gray-50 rounded-br-md w-full hover:bg-gray-100 text-center"
    >
      <DeleteBtn />
    </form>
  );
};

export const DeleteButtonPemainDok = ({ id }: { id: string }) => {
  const deleteImageWithId = deleteDataPemainDok.bind(null, id);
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
