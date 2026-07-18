"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

const CreateFormPage = () => {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;

  const [email, setEmail] = useState("");
  const [submit, setSubmit] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (submit !== "") {
      redirect(`/transaksi/tickets/nonUser?search=${email}`);
    }
  }, [submit]);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="mx-8 my-14">
        <h1 className="text-2xl font-bold mb-5">Transaction by Email</h1>
        <div className="my-5">
          <div className="text-xs text-slate-700">
            <div className="text-xs my-2 font-bold italic">
              Insert Your Email on Transaction :
            </div>
          </div>
          <div className="m-4 p-2">
            <div className="mb-4 pt-2">
              <p className="p-1">Email :</p>
              <input
                type="text"
                className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                placeholder="Email..."
                onChange={(e: any) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2 italic">{}</p>
          </div>
          <div
            className={`${email !== "" ? `` : `opacity-50`} shadow-md tracking-[4px] mx-8 my-4 rounded-md text-white bg-gradient-to-l from-blue-700/90 from-10% via-sky-600/75 via-30% to-indigo-500/90 to-90% flex justify-center p-2`}
            onClick={() => {
              if (email !== "") {
                setSubmit("submit");
                setLoading(true);
              } else {
                setSubmit("");
                setLoading(false);
              }
            }}
          >
            {loading == true ? `PROCESSING...` : `CHECK`}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateFormPage;
