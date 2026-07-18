"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoMdLogOut } from "react-icons/io";
import { useRouter, useSearchParams } from "next/navigation";
import { gambar, User, vendorDok } from "@prisma/client";
import { PiDownloadFill } from "react-icons/pi";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { useFormState } from "react-dom";
import useDebounce from "@/components/pageComponent/debounce/useDebounce";
import { SubmitButtonRegis } from "@/components/registration/team/button";
import { updateDataTeamSup } from "@/components/registration/supporter/actions";
import RichTextEditor from "@/components/pageComponent/textEditor/tipTap";
import ListPemainDance from "@/components/registration/dance/listPemainDance";
import { updateDataVendorDok } from "@/components/registration/dokumentasi/actions";
import ListPemainDok from "@/components/registration/dokumentasi/listPemainDance";

const Page = () => {
  const router = useRouter();
  const params = useSearchParams();
  const idTeam = params.get("team");
  const landing = params.get("landing");
  const { debounce } = useDebounce();
  const [team, setTeam] = useState<vendorDok | undefined>();
  const [user, setUser] = useState<User | undefined>();

  const [logo, setLogo] = useState<gambar[]>([]);
  const [navLogoA, setNavLogoA] = useState<gambar>();
  useEffect(() => {
    if (logo.length > 0) {
      setNavLogoA(logo[4]);
    }
  }, [logo]);

  const [post, setPost] = useState("");
  const onChange = (content: string) => {
    setPost(content);
  };

  const [editTeamBtn, setEditTeamBtn] = useState(false);

  const [state, formActionTeam] = useFormState(
    updateDataVendorDok.bind(null, team ? team.id : ""),
    null,
  );

  const handleSave = () => {
    setEditTeamBtn(false);
  };
  const debounceSave = debounce(handleSave, 3000);

  const fetching = async (url: string) => {
    await fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setTeam(data.team);
        setUser(data.user);
        setLogo(data.logo);
        setEditTeamBtn(false);
      });
  };

  useEffect(() => {
    fetching(`/api/registration/dokumentasi/akun?idTeam=${idTeam}`);
  }, []);
  useEffect(() => {
    if (state?.message === "success") {
      fetching(`/api/registration/dokumentasi/akun?idTeam=${idTeam}`);
    }
  }, [state]);

  return (
    <div className="">
      <div className="bg-slate-200 px-6 py-4 fixed top-0 w-full z-10">
        <div className="flex justify-between">
          <div className="">
            <Image
              src={navLogoA?.image || "/kosong.png"}
              alt=""
              width={120}
              height={120}
            />
          </div>
          <div className="flex justify-end items-center">
            <Link href="/" className="text-xs font-bold text-slate-500 italic">
              Log out
            </Link>
            <Link href="/" className="px-2">
              <IoMdLogOut size={30} className="text-slate-900" />
            </Link>
          </div>
        </div>
        <div className="mt-4 py-2 bg-white rounded-xl font-bold tracking-wide">
          <div className="flex justify-around py-1">
            <div
              className={`text-slate-400 cursor-pointer ${
                landing === "regis"
                  ? `bg-slate-200 px-4 rounded-xl text-slate-700 text-sm`
                  : `text-xs`
              }`}
              onClick={() =>
                router.push(
                  `/registration/dokumentasi/akun?team=${idTeam}&landing=regis`,
                )
              }
            >
              Registration
            </div>
            <div
              className={`text-slate-400 cursor-pointer ${
                landing === "team"
                  ? `bg-slate-200 px-4 rounded-xl text-slate-700 text-sm`
                  : `text-xs`
              }`}
              onClick={() =>
                router.push(
                  `/registration/dokumentasi/akun?team=${idTeam}&landing=team`,
                )
              }
            >
              Team
            </div>
            <div
              className={`text-slate-400 cursor-pointer ${
                landing === "pemain"
                  ? `bg-slate-200 px-4 rounded-xl text-slate-700 text-sm`
                  : `text-xs`
              }`}
              onClick={() =>
                router.push(
                  `/registration/dokumentasi/akun?team=${idTeam}&landing=pemain`,
                )
              }
            >
              Pemain
            </div>
            {/* {team?.bayarJumlah == team?.admJumlah || team?.bayarJumlah == dp ? (
              <div
                className={`text-slate-400 cursor-pointer ${
                  landing === "pemain"
                    ? `bg-slate-200 px-4 rounded-xl text-slate-700 text-sm`
                    : `text-xs`
                }`}
                onClick={() =>
                  router.push(
                    `/registration/team/akun?team=${idTeam}&landing=pemain`
                  )
                }
              >
                Pemain
              </div>
            ) : (
              <></>
            )} */}
          </div>
        </div>
      </div>
      <div className="mt-[130px] laptop:flex laptop:justify-center">
        <div className="laptop:w-[80%]">
          {landing === "regis" && (
            <div className="laptop:mx-10">
              <div className="flex justify-between m-4 p-2">
                <div className="text-center font-bold">Team Dashboard</div>
              </div>
              <div className="flex bg-slate-100 text-sm m-4 items-center p-2 rounded-xl">
                <div className="w-[75%]">
                  <div className="mb-1">
                    <div className="text-slate-500 font-bold text-xs">
                      # Team
                    </div>
                    <div className="text-black font-bold tracking-wide">
                      {team?.namaVendor}
                    </div>
                  </div>
                  <div className="mb-2">
                    <div className="text-slate-400 font-bold text-xs italic">
                      ( {team?.deskripsi} )
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="">
                    <Image
                      src={team ? team.logo : "/kosong.png"}
                      alt=""
                      width={70}
                      height={70}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          {landing === "team" && (
            <div className="">
              <div className="m-4">
                <div className="border-b mb-2 flex justify-between items-center">
                  <div className="font-bold">Team Profile</div>
                  <div
                    onClick={() => setEditTeamBtn(!editTeamBtn)}
                    className={
                      editTeamBtn
                        ? `hidden`
                        : `bg-sky-500 py-1 px-4 rounded-md text-white cursor-pointer`
                    }
                  >
                    Edit
                  </div>
                </div>
                {editTeamBtn ? (
                  <div className="mx-4 my-2">
                    <form action={formActionTeam}>
                      <div className="mb-4 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Nama Tim :
                        </p>
                        <input
                          type="text"
                          name="namaVendor"
                          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                          placeholder="Nama Tim..."
                          defaultValue={team?.namaVendor}
                        />
                        <div aria-live="polite" aria-atomic="true">
                          <p className="text-sm text-red-500 mt-2">
                            {state?.error?.namaVendor}
                          </p>
                        </div>
                      </div>
                      <div className="mb-4 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Nomor HP :
                        </p>
                        <input
                          type="text"
                          name="noTelp"
                          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                          placeholder="No Telp..."
                          defaultValue={team?.noTelp}
                        />
                        <div aria-live="polite" aria-atomic="true">
                          <p className="text-sm text-red-500 mt-2">
                            {state?.error?.noTelp}
                          </p>
                        </div>
                      </div>
                      <div className="mb-4 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Deskripsi :
                        </p>
                        <input
                          type="text"
                          name="deskripsi"
                          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                          placeholder="Deskripsi..."
                          defaultValue={team?.deskripsi}
                        />
                        <div aria-live="polite" aria-atomic="true">
                          <p className="text-sm text-red-500 mt-2">
                            {state?.error?.deskripsi}
                          </p>
                        </div>
                      </div>
                      <div className="mb-4 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Link Instagram :
                        </p>
                        <input
                          type="text"
                          name="link"
                          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
                          placeholder="Link..."
                          defaultValue={team?.link}
                        />
                        <div aria-live="polite" aria-atomic="true">
                          <p className="text-sm text-red-500 mt-2">
                            {state?.error?.link}
                          </p>
                        </div>
                      </div>
                      <div className="mb-4 pt-2">
                        <p className="text-xs font-bold text-slate-500 italic">
                          Logo :
                        </p>
                        <input
                          type="file"
                          name="logo"
                          className="file:py-2 file:px-4 file:mr-4 file:rounded-sm file:border-0 file:bg-gray-200 hover:file:bg-gray-300 file:cursor-pointer border border-gray-400 w-full"
                        />
                        <div aria-live="polite" aria-atomic="true">
                          <p className="text-sm text-red-500 mt-2">
                            {state?.error?.logo}
                          </p>
                        </div>
                      </div>
                      <div className="mb-4 pt-4">
                        <div className="">
                          <SubmitButtonRegis label="editTeam" />
                        </div>
                      </div>
                      <div
                        onClick={() => setEditTeamBtn(!editTeamBtn)}
                        className={
                          editTeamBtn
                            ? `bg-stone-200 py-2 px-4 rounded-md text-center my-4 cursor-pointer mb-4`
                            : `hidden`
                        }
                      >
                        Close
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="mx-4 my-2">
                    <div className="">
                      <div className="">
                        <Image
                          src={team ? team.logo : "/user.jpg"}
                          alt=""
                          width={70}
                          height={70}
                        />
                      </div>
                    </div>
                    <div className="mb-2 pt-2">
                      <p className="text-xs font-bold text-slate-500 italic">
                        Nama Tim :
                      </p>
                      <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                        {team?.namaVendor}
                      </div>
                    </div>
                    <div className="mb-2 pt-2">
                      <p className="text-xs font-bold text-slate-500 italic">
                        No Telp :
                      </p>
                      <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                        {team?.noTelp}
                      </div>
                    </div>
                    <div className="mb-2 pt-2">
                      <p className="text-xs font-bold text-slate-500 italic">
                        Deskripsi :
                      </p>
                      <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                        {team?.deskripsi}
                      </div>
                    </div>
                    <div className="mb-2 pt-2">
                      <p className="text-xs font-bold text-slate-500 italic">
                        Link IG / website :
                      </p>
                      <div className="py-1 px-4 bg-stone-100 rounded-sm w-full">
                        {team?.link}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          {landing === "pemain" && (
            <div className="laptop:my-10">
              <div className="flex bg-slate-100 text-sm m-4 items-center p-2 rounded-xl">
                <div className="w-[75%]">
                  <div className="mb-1">
                    <div className="text-slate-500 font-bold text-xs">
                      # Team
                    </div>
                    <div className="text-black font-bold tracking-wide">
                      {team?.namaVendor}
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="">
                    <Image
                      src={team ? team.logo : "/user.jpg"}
                      alt=""
                      width={70}
                      height={70}
                    />
                  </div>
                </div>
              </div>
              <ListPemainDok idTeam={idTeam || ""} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;
