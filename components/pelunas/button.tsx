"use client";
import { useFormStatus } from "react-dom";
import { clsx } from "clsx";
import { deleteData } from "@/components/registration/booking/actions";
import { RiDeleteBinLine } from "react-icons/ri";

export const ScanLunasRegisButton = ({ label }: { label: string }) => {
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
      {label === "scan" && <>{pending ? "Processing..." : "Scan"}</>}
    </button>
  );
};
