"use client";
import { useFormState } from "react-dom";
import { nomorTanding, team } from "@prisma/client";
import { loginRegistrasiTeam } from "./actions";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { SubmitButtonRegis } from "./button";

const LoginFormTeam = ({
  idTeam,
  noTanding,
}: {
  idTeam: team;
  noTanding: nomorTanding;
}) => {
  const [state, formAction] = useFormState(loginRegistrasiTeam, null);
  const [eye, setEye] = useState(false);
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">LOGIN TEAM</h1>
        <form action={formAction}>
          <input
            type="text"
            name="idTeam"
            className="hidden"
            value={idTeam.id}
          />
          <div className="text-xs text-slate-700">
            <p>
              Pastikan anda telah memiliki kode akses ( Password ) dari panitia
              penyelenggara.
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
            <p className="text-sm text-red-500 mt-2 italic">{state?.message}</p>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButtonRegis label="upload" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginFormTeam;
