"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "./button";
import {
  signUpCredentials,
  signUpCredentialsNoVerif,
} from "@/components/auth/actions";
import { FiEyeOff, FiEye } from "react-icons/fi";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function FormRegisterNoVerif() {
  const [state, formAction] = useFormState(signUpCredentialsNoVerif, null);
  const [eye, setEye] = useState(false);
  const [eye2, setEye2] = useState(false);
  return (
    <form action={formAction} className="laptop:w-1/2">
      <div className="mx-4 mt-2 mb-6">
        <div className="text-2xl text-white font-bold my-3 text-center">
          DAFTAR ISL ID
        </div>
        <p className="text-white text-xs mx-6 text-center">
          Welcome in Sign Up Form ISL ID. Please insert data below to register
          your account.
        </p>
        <div className="mx-2 my-6">
          <p className="text-white text-xs mb-2">Nama :</p>
          <div className="relative mb-3 w-full">
            <input
              type="text"
              name="name"
              className="py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
              placeholder="Nama"
            />
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.name}</p>
          </div>
        </div>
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
        <div className="mx-2 my-6">
          <p className="text-white text-xs mb-2">Password :</p>
          <div className="flex justify-between items-center">
            <div className="relative mb-3 w-full">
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
        <div className="mx-2 my-6">
          <p className="text-white text-xs mb-2">Confirm Password :</p>
          <div className="flex justify-between items-center">
            <div className="relative mb-3 w-full">
              <input
                type={eye2 ? "text" : "password"}
                name="confirmpassword"
                className="py-2 px-4 text-sm rounded-md border border-gray-200 w-full"
                placeholder="Confirm Password"
              />
            </div>
            {eye2 ? (
              <FiEye
                size={20}
                className="cursor-pointer w-1/6 text-white"
                onClick={() => setEye2(!eye2)}
              />
            ) : (
              <FiEyeOff
                size={20}
                className="cursor-pointer w-1/6 text-white"
                onClick={() => setEye2(!eye2)}
              />
            )}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">
              {state?.error?.confirmpassword}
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
        <div className="flex justify-center">
          <SubmitButton label="register" />
        </div>
      </div>
      <div className="text-sm my-6 text-white flex justify-center">
        <p className="text-sm font-medium mx-1">Already have an account ?</p>
        <Link href="/login" className="mx-1 font-bold">
          Login Here
        </Link>
      </div>
    </form>
  );
}
