"use client";
import { useFormStatus } from "react-dom";
import { clsx } from "clsx";
import Link from "next/link";
import { linkToIdTicket } from "./actions";

export const LinkBeliTiket = ({ id }: { id: string }) => {
  const { pending } = useFormStatus();
  const redirectLink = linkToIdTicket.bind(null, id);
  return (
    <form action={redirectLink}>
      <button
        className={clsx(
          "bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% tracking-[4px] text-white w-full font-medium py-2.5 px-6 text-base rounded-md hover:bg-slate-600",
          { "opacity-50 cursor-progress": pending }
        )}
        type="submit"
        disabled={pending}
      >
        <>{pending ? "Ordering..." : "BELI TICKET"}</>
      </button>
    </form>
  );
};
