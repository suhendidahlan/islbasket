"use client";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/ticket/identity/button";
import { transaksi } from "@prisma/client";
import { updateDataTransaksi } from "./actions";

interface Props {
  data: transaksi;
  pajak: number;
  diskon: number;
  total: number;
}

const CreateFormTransaksiNonUser = ({ data, pajak, diskon, total }: Props) => {
  const [state, formAction] = useFormState(
    updateDataTransaksi.bind(null, data.id),
    null
  );

  //

  return (
    <div className="">
      <div aria-live="polite" aria-atomic="true">
        <p className="text-sm text-red-500 mx-4 my-2">{state?.message}</p>
      </div>
      <form action={formAction}>
        <div className="mx-4 my-2">
          <div className="flex p-1 font-bold border-b">
            <div className="">2.</div>
            <div className="mx-2">Your Information</div>
          </div>

          <div className="mb-4 pt-2">
            <input
              type="text"
              name="nama"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Nama Lengkap..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.nama}</p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <input
              type="text"
              name="noTelp"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="No Telp..."
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.noTelp}
              </p>
            </div>
          </div>
          <div className="mb-4 pt-2">
            <div className="flex p-1 font-bold border-b">
              <div className="">3.</div>
              <div className="mx-2">Payment Method</div>
            </div>
            <select
              name="metodeBayar"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            >
              <option value="cash">Cash</option>
              <option value="online">Online</option>
            </select>
          </div>
          <div className="mb-4 pt-4">
            <SubmitButton label="upload" />
          </div>
        </div>
        <input
          type="text"
          name="pajak"
          className="hidden"
          defaultValue={pajak}
        />
        <input
          type="text"
          name="disc"
          className="hidden"
          defaultValue={diskon}
        />
        <input
          type="text"
          name="total"
          className="hidden"
          defaultValue={total}
        />
        <input
          type="text"
          name="email"
          className="hidden"
          defaultValue={data.email}
        />
      </form>
    </div>
  );
};

export default CreateFormTransaksiNonUser;
