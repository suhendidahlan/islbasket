"use client";
import React from "react";
import { Modal, Ripple, initTWE } from "tw-elements";
import { useEffect } from "react";
import QRCodeImage from "@/components/pageComponent/qrcode/qrCode";

const ModalTransaksiCash = ({ idTransaksi }: { idTransaksi: string }) => {
  useEffect(() => {
    const init = async () => {
      const { Modal, Ripple, initTWE } = await import("tw-elements");
      initTWE({ Modal, Ripple });
    };
    init();
  }, []);
  return (
    <div className="">
      <button
        type="button"
        className="inline-block rounded bg-primary px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-slate-700 shadow-primary-3 transition duration-150 ease-in-out hover:bg-primary-accent-300 hover:shadow-primary-2 focus:bg-primary-accent-300 focus:shadow-primary-2 focus:outline-none focus:ring-0 active:bg-primary-600 active:shadow-primary-2 dark:shadow-black/30 dark:hover:shadow-dark-strong dark:focus:shadow-dark-strong dark:active:shadow-dark-strong"
        data-twe-toggle="modal"
        data-twe-target="#exampleModalScrollable"
        data-twe-ripple-init
        data-twe-ripple-color="light"
      >
        Bayar
      </button>

      <div
        data-twe-modal-init
        className="fixed left-0 top-0 z-[1055] hidden h-full w-full overflow-y-auto overflow-x-hidden outline-none"
        id="exampleModalScrollable"
        tabIndex={-1}
        aria-labelledby="exampleModalScrollableLabel"
        aria-hidden="true"
      >
        <div
          data-twe-modal-dialog-ref
          className="pointer-events-none relative h-[calc(100%-1rem)] w-auto translate-y-[-50px] opacity-0 transition-all duration-300 ease-in-out min-[576px]:mx-auto min-[576px]:mt-7 min-[576px]:h-[calc(100%-3.5rem)] min-[576px]:max-w-[500px]"
        >
          <div className="pointer-events-auto relative flex max-h-[100%] w-full h-screen flex-col overflow-hidden rounded-md border-none bg-white bg-clip-padding text-current shadow-4 outline-none dark:bg-surface-dark">
            <div className="relative overflow-y-auto p-4">
              <div className="mt-20">
                <div className="">
                  <QRCodeImage data={idTransaksi} width={100} />
                </div>
                <p>ID : {idTransaksi}</p>
                <div className="">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Quibusdam vel labore nisi, in iusto blanditiis alias vero.
                  Labore voluptatem accusamus, a ipsum id commodi doloribus
                  vitae eius.
                </div>
              </div>
            </div>

            <div className="flex flex-shrink-0 flex-wrap items-center justify-end rounded-b-md border-t-2 border-neutral-100 p-4 dark:border-white/10">
              <button
                type="button"
                className="inline-block rounded bg-primary-100 px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-primary-700 transition duration-150 ease-in-out hover:bg-primary-accent-200 focus:bg-primary-accent-200 focus:outline-none focus:ring-0 active:bg-primary-accent-200 dark:bg-primary-300 dark:hover:bg-primary-400 dark:focus:bg-primary-400 dark:active:bg-primary-400"
                data-twe-modal-dismiss
                data-twe-ripple-init
                data-twe-ripple-color="light"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalTransaksiCash;
