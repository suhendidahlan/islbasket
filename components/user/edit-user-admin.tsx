"use client";
import { User } from "@prisma/client";
import type React from "react";
import Image from "next/image";
import { FaRegUserCircle } from "react-icons/fa";
import { useFormState } from "react-dom";
import { updateDataUserAdmin } from "@/components/user/actions";
import { SubmitButtonEditPass } from "./button";
import { ImageUsers } from "../pageComponent/image/users";

const EditUserAccountAdmin = ({ data }: { data: User }) => {
  const [state, formAction] = useFormState(
    updateDataUserAdmin.bind(null, data.id),
    null,
  );
  return (
    <div className="">
      <form action={formAction}>
        <p className="text-sm italic text-slate-600">Image :</p>
        <div className="flex w-full justify-center my-2">
          {data?.image ? (
            <ImageUsers
              src={data.keyImage}
              width={100}
              height={100}
              alt="image-user"
              myClass="rounded-md"
            />
          ) : (
            <FaRegUserCircle size={40} />
          )}
        </div>
        <input type="file" name="image" className="text-sm my-2" />
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-red-500 mt-2">{state?.error?.image}</p>
        </div>
        <div className="m-2">
          <p className="text-sm italic text-slate-600">Name :</p>
          <input
            type="text"
            name="name"
            defaultValue={data.name}
            className="text-center p-2 bg-slate-100 rounded-md text-sm"
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.name}</p>
          </div>
        </div>
        <div className="m-2">
          <p className="text-sm italic text-slate-600">No Telp / Whatsapp :</p>
          <input
            type="text"
            name="telp"
            defaultValue={data.telp || ""}
            className="text-center p-2 bg-slate-100 rounded-md text-sm"
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.telp}</p>
          </div>
        </div>
        <div className="m-2">
          <p className="text-sm italic text-slate-600">Alamat :</p>
          <input
            type="text"
            name="alamat"
            defaultValue={data.alamat || ""}
            className="text-center p-2 bg-slate-100 rounded-md text-sm"
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.alamat}</p>
          </div>
        </div>
        <div className="m-2">
          <p className="text-sm italic text-slate-600">Diskon :</p>
          <input
            type="number"
            name="diskon"
            defaultValue={data.diskon}
            className="text-center p-2 bg-slate-100 rounded-md text-sm"
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.diskon}</p>
          </div>
        </div>
        <div className="m-2">
          <p className="text-sm italic text-slate-600">Kredit :</p>
          <input
            type="number"
            name="kredit"
            defaultValue={data.kredit}
            className="text-center p-2 bg-slate-100 rounded-md text-sm"
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.kredit}</p>
          </div>
        </div>
        <div className="m-2">
          <p className="text-sm italic text-slate-600">Poin :</p>
          <input
            type="number"
            name="poin"
            defaultValue={data.poin}
            className="text-center p-2 bg-slate-100 rounded-md text-sm"
          />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.poin}</p>
          </div>
        </div>
        <div className="m-2">
          <p className="text-sm italic text-slate-600">Role :</p>
          <select name="role" className="p-2" defaultValue={data.role}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="pelunas">Pelunas</option>
            <option value="gate">Ticket Killer</option>
          </select>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.role}</p>
          </div>
        </div>
        <div className="m-2">
          <p className="text-sm italic text-slate-600">Role :</p>
          <select
            name="isActive"
            className="p-2"
            defaultValue={data.isActive == true ? "on" : "off"}
          >
            <option value="on">Activate</option>
            <option value="off">Kill</option>
          </select>
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">
              {state?.error?.isActive}
            </p>
          </div>
        </div>
        <div className="my-4">
          <SubmitButtonEditPass label="submit" />
        </div>
      </form>
    </div>
  );
};

export default EditUserAccountAdmin;
