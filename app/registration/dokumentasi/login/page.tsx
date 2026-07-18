"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { SubmitButtonRegis } from "@/components/registration/team/button";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { teamDance } from "@prisma/client";
import { loginRegistrasiVendorDok } from "@/components/registration/dokumentasi/actions";

const CreateFormPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const [team, setTeam] = useState<teamDance>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [state, formAction] = useFormState(loginRegistrasiVendorDok, null);
  const [eye, setEye] = useState(false);
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setTeam(data.team);
        });
    };
    fetching(`/api/registration/dokumentasi/login?search=${search}`);
  }, [search]);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="flex items-center justify-center br-slate-100 laptop:my-[100px]">
        <div className="bg-white rounded-sm shadow p-8">
          <h1 className="text-2xl font-bold mb-5">LOGIN TEAM</h1>
          <form action={formAction}>
            <input
              type="text"
              name="idTeam"
              className="hidden"
              defaultValue={team?.id}
            />
            <div className="text-xs text-slate-700">
              <p>
                Pastikan anda telah memiliki kode akses ( Password ) dari
                panitia penyelenggara.
              </p>
              <div className="text-xs my-2 font-bold italic">
                Insert Your Team Code / Password :
              </div>
            </div>
            <div className="mb-4 pt-2">
              <div className="flex items-center">
                <input
                  type={eye ? "text" : "password"}
                  name="password"
                  className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                  placeholder="Kode Akses..."
                />
                {eye ? (
                  <FiEye
                    size={20}
                    className="cursor-pointer w-1/6"
                    onClick={() => setEye(!eye)}
                  />
                ) : (
                  <FiEyeOff
                    size={20}
                    className="cursor-pointer w-1/6"
                    onClick={() => setEye(!eye)}
                  />
                )}
              </div>

              <div aria-live="polite" aria-atomic="true">
                <p className="text-sm text-red-500 mt-2">
                  {state?.error?.password}
                </p>
              </div>
            </div>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2 italic">
                {state?.message}
              </p>
            </div>
            <div className="mb-4 pt-4">
              <SubmitButtonRegis label="upload" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateFormPage;
