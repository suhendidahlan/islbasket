"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "./button";
import { signInCredentials } from "@/components/auth/actions";
import { FiEyeOff, FiEye } from "react-icons/fi";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function FormLogin() {
  const [state, formAction] = useFormState(signInCredentials, null);
  const [eye, setEye] = useState(false);
  return (
    <form action={formAction} className="laptop:w-1/2">
      <div className="mx-4 mt-2 mb-6">
        <div className="text-center text-2xl text-white font-bold my-3">
          SIGN IN ISL ID
        </div>
        <p className="text-center text-white text-xs mx-6">
          Welcome back. Login with your ISL ID to explore the ISL Futsal Fan
          Base.
        </p>
        <div className="mx-2 my-6">
          <p className="text-white text-xs mb-2">Email :</p>
          <div className="relative mb-3 w-full">
            <input
              type="email"
              name="email"
              className="py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
              placeholder="Email"
            />
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.email}</p>
          </div>
        </div>
        <div className="mx-2 my-2">
          <p className="text-white text-xs mb-2">Password :</p>
          <div className="flex justify-between items-center">
            <div className="relative w-full">
              <input
                type={eye ? "text" : "password"}
                name="password"
                className="py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
                placeholder="Password"
              />
            </div>
            {eye ? (
              <FiEye
                size={20}
                className="cursor-pointer w-1/6 text-white"
                onClick={() => setEye(!eye)}
              />
            ) : (
              <FiEyeOff
                size={20}
                className="cursor-pointer w-1/6 text-white"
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
        <div
          aria-live="polite"
          aria-atomic="true"
          className={state?.message ? `mb-4 mx-4` : `hidden`}
        >
          <p className="text-sm text-white bg-red-600 p-2 rounded-md">
            {state?.message}
          </p>
        </div>
        <div className="text-sm text-white italic mt-6 font-bold mx-2">
          <Link href={`/user/lupa-password`}>Lupa Password?</Link>
        </div>
      </div>
      <div className="flex justify-center">
        <SubmitButton label="login" />
      </div>
      <div className="text-sm my-6 text-white flex justify-center">
        <p className="text-sm font-medium mx-1">
          Don{`&apos;`}t have an account ?
        </p>
        <Link href="/registerNoVerif" className="mx-1 font-bold">
          Register Here
        </Link>
      </div>
    </form>
  );
}
