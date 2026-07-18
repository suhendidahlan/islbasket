"use client";
import { useFormStatus } from "react-dom";
import { clsx } from "clsx";
import Link from "next/link";

export const SubmitButton = ({ label }: { label: string }) => {
  const { pending } = useFormStatus();
  return (
    <button
      className={clsx(
        "bg-sky-500 text-white font-medium py-1.5 px-20 text-base border border-white rounded-md hover:bg-sky-400",
        { "opacity-50 cursor-progress": pending }
      )}
      type="submit"
      disabled={pending}
    >
      {label === "register" ? (
        <div className="">{pending ? "Signing Up..." : "Register Now"}</div>
      ) : (
        <div className="">{pending ? "Signing In..." : "Log In Now"}</div>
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

// export const DeleteButton = ({ id }: { id: string }) => {
//   const deleteImageWithId = deleteData.bind(null, id);
//   return (
//     <form
//       action={deleteImageWithId}
//       className="py-3 text-sm bg-gray-50 rounded-br-md w-full hover:bg-gray-100 text-center"
//     >
//       <DeleteBtn />
//     </form>
//   );
// };

const DeleteBtn = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
};
