"use client";
import { useFormStatus } from "react-dom";
import { clsx } from "clsx";
import Link from "next/link";
import { deleteData } from "@/components/dashboard/matches/game/actions";
import { TiDelete } from "react-icons/ti";

export const SubmitButton = ({ label }: { label: string }) => {
  const { pending } = useFormStatus();
  return (
    <button
      className={clsx(
        "bg-slate-800 text-white w-full font-medium py-2.5 px-6 text-base rounded-md hover:bg-slate-600",
        { "opacity-50 cursor-progress": pending }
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

export const EditButton = ({ id }: { id: string }) => {
  return (
    <Link
      href={`edit/${id}`}
      className="py-3 text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center"
    >
      Edit
    </Link>
  );
};

export const DeleteButtonPertandingan = ({ id }: { id: string }) => {
  const deleteImageWithId = deleteData.bind(null, id);
  return (
    <form
      action={deleteImageWithId}
      className="py-3 text-sm bg-gray-50 rounded-br-md w-full hover:bg-gray-100 text-center"
    >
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

export const BgNomorTanding = ({ data }: { data: string }) => {
  let bgCat;
  if (data === "SMA Boys") {
    bgCat = "bg-blue-500 text-white";
  } else if (data === "SMA Girls") {
    bgCat = "bg-pink-500 text-white";
  } else {
    bgCat = "bg-slate-200 text-slate-500";
  }
  return (
    <div
      className={`${bgCat} w-[10%] text-[10px] laptop:text-[14px] rounded-md leading-[10px] p-1 m-1 text-center tracking-wider font-bold`}
    >
      {data}
    </div>
  );
};
