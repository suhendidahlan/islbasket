"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import { redirect, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const CreateFormPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [eye, setEye] = useState(false);
  const [password, setPassword] = useState("");
  const [submit, setSubmit] = useState("");
  const [res, setRes] = useState("");
  const [resFailed, setResFailed] = useState("");
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idVendor: search, password }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRes(data.res);
        });
    };
    if (submit !== "") {
      fetching(`/api/dokumentasi/vendor/login?search=${search}`);
    }
  }, [submit]);
  useEffect(() => {
    if (res === "success") {
      redirect(`/documentation/vendor/akun?idVendor=${search}`);
    } else {
      setSubmit("");
      setPassword("");
      setRes("");
      if (res === "failed") {
        setResFailed("Password Anda Tidak Sesuai.");
      } else if (res === "no vendor") {
        setResFailed("Account Tidak Ditemukan");
      }
    }
  }, [res]);
  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="flex items-center justify-center br-slate-100">
        <div className="bg-white rounded-sm shadow p-8">
          <h1 className="text-2xl font-bold mb-5">LOGIN TEAM</h1>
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
                className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                placeholder="Kode Akses..."
                onChange={(e: any) => setPassword(e.target.value)}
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
          </div>
          <div className="mb-4 pt-4">
            <button
              onClick={() => {
                setSubmit("submit");
                setResFailed("");
              }}
              className={`${submit !== "" ? `opacity-50 italic` : ``} text-white bg-slate-800 py-1 px-8 rounded-xl`}
            >
              {submit !== "" ? `Processing...` : `Login`}
            </button>
          </div>
          <div className="text-italic my-5 text-red-500 text-center">
            {resFailed}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateFormPage;
