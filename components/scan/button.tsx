"use client";
import { useFormStatus } from "react-dom";
import { clsx } from "clsx";

export const SubmitButton = ({ label }: { label: string }) => {
  const { pending } = useFormStatus();
  return (
    <button
      className={clsx(
        "bg-slate-800 text-white w-full font-medium py-2 px-20 text-base rounded-md hover:bg-slate-600 text-sm",
        { "opacity-50 cursor-progress": pending }
      )}
      type="submit"
      disabled={pending}
    >
      {label === "submit" ? (
        <>{pending ? "Scanning..." : "Scan"}</>
      ) : (
        <>{pending ? "Scanning..." : "Scan"}</>
      )}
    </button>
  );
};
