"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/pageComponent/navbar/page";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { imageDok, pemainDok, pertandingan } from "@prisma/client";
import { rupiah } from "@/components/pageComponent/intl/intl";
import { AiOutlineCloseSquare } from "react-icons/ai";
import { MdChecklist } from "react-icons/md";
import Link from "next/link";
import { ImagePemain } from "@/components/registration/pemain/imagePemain";
import { ImageDok } from "@/components/pageComponent/image/dokumentasi";

const ListTeamPage = () => {
  const params = useSearchParams();
  const search = params.get("search");
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [match, setMatch] = useState<pertandingan>();
  const [gambar, setGambar] = useState<imageDok[]>([]);
  const [pemain, setPemain] = useState<pemainDok>();
  const [akses, setAkses] = useState(true);

  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setMatch(data.match);
          setGambar(data.gambar);
          setPemain(data.pemain);
          setAkses(data.akses);
        });
    };
    fetching(`/api/dokumentasi/vendor?search=${search}`);
  }, []);

  useEffect(() => {
    if (akses == false) {
      redirect(`/notFound`);
    }
  }, [akses]);

  //input
  const [fileList, setFileList] = useState([]);
  const [submit, setSubmit] = useState("");
  const [res, setRes] = useState("");
  const [idRes, setIdRes] = useState("");
  const [itemUpload, setItemUpload] = useState<string[]>([]);
  const [load, setLoad] = useState(0);

  const handleFileChange = (e: any) => {
    // Mengubah FileList menjadi array dan menyimpannya ke state
    setFileList(Array.from(e.target.files));
  };

  useEffect(() => {
    if (submit !== "") {
      //   const data = {
      //     idKompetisi: match?.idKompetisi,
      //     idRegional: match?.idRegional,
      //     idNomorTanding: match?.idNomorTanding,
      //     idBabak: match?.idBabak,
      //     idUser: user.id,
      //   };
      fileList.map(async (item, i) => {
        const formData = new FormData();
        formData.append("file", item);
        await fetch(
          `/api/dokumentasi/vendor/upload?idKompetisi=${match?.idKompetisi}&idRegional=${match?.idRegional}&idNomorTanding=${match?.idNomorTanding}&idBabak=${match?.idBabak}&idHari=${match?.idHari}&idPertandingan=${match?.id}&idVendor=${pemain?.idVendor}&idPemain=${pemain?.id}`,
          {
            method: "POST",
            body: formData,
          },
        )
          .then((res) => {
            return res.json();
          })
          .then((data) => {
            setRes(data.res);
            setIdRes(data.itemUpload);
            setLoad(i + 1);
          });
      });
    }
  }, [submit]);

  useEffect(() => {
    setItemUpload([...itemUpload, idRes]);
  }, [idRes]);

  const router = useRouter();

  useEffect(() => {
    // const fetching = async (url: string) => {
    //   await fetch(url)
    //     .then((res) => {
    //       return res.json();
    //     })
    //     .then((data) => {
    //       setSession(data.session);
    //       setMatch(data.match);
    //       setGambar(data.gambar);
    //       setPemain(data.pemain);
    //       setRes("");
    //       setItemUpload([]);
    //       setSubmit("");
    //       setFileList([]);
    //     });
    // };
    if (fileList.length > 0) {
      if (fileList.length == itemUpload.length - 1) {
        // fetching(`/api/dokumentasi/vendor?search=${search}`);
        router.refresh();
        setSubmit("");
      }
    }
  }, [itemUpload]);

  //delete
  interface PropsDel {
    idItem: string;
  }
  [];
  const [itemDelFix, setItemDelFix] = useState<imageDok[]>([]);
  const [checking, setChecking] = useState("");
  const [submitDel, setSubmitDel] = useState("");
  const [resDel, setResDel] = useState("");
  const [allSigned, setAllSigned] = useState(false);
  useEffect(() => {
    if (allSigned == true) {
      setItemDelFix(gambar);
    } else {
      setItemDelFix([]);
    }
  }, [allSigned]);
  useEffect(() => {
    if (checking !== "") {
      const idP = itemDelFix.filter((dt) => dt.id === checking);
      if (idP.length > 0) {
        const idNew = itemDelFix.filter((dt) => dt.id !== checking);
        setItemDelFix(idNew);
        setChecking("");
      } else {
        const ply = {
          idItem: checking,
        };
        const img = gambar.filter((im) => im.id === checking)[0];
        setItemDelFix([...itemDelFix, img]);
        setChecking("");
      }
    }
  }, [checking]);

  useEffect(() => {
    const fetchDel = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ itemDelFix }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResDel(data.res);
        });
    };
    if (submitDel !== "") {
      fetchDel(`/api/dokumentasi/vendor/delete`);
    }
  }, [submitDel]);

  //Edit Price
  const [submitEdit, setSubmitEdit] = useState("");
  const [resEdit, setResEdit] = useState("");
  const [price, setPrice] = useState("");
  useEffect(() => {
    const fetchEdit = async (url: string) => {
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ itemDelFix }),
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setResEdit(data.res);
        });
    };
    if (submitEdit !== "") {
      fetchEdit(`/api/dokumentasi/vendor/editPrice?price=${price}`);
    }
  }, [submitEdit]);

  //refresh
  useEffect(() => {
    const fetching = async (url: string) => {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setMatch(data.match);
          setGambar(data.gambar);
          setPemain(data.pemain);
          setResDel("");
          setItemDelFix([]);
          setSubmitDel("");
          setResEdit("");
          setSubmitEdit("");
          setPrice("");
        });
    };
    if (resDel === "success" || resEdit === "success") {
      fetching(`/api/dokumentasi/vendor?search=${search}`);
    }
  }, [resDel, resEdit]);

  return (
    <div className="">
      <Navbar data={user} role={role} />
      <div className="h-20"></div>
      <div className="">
        <div className={`mx-2 my-3 cursor-pointer border-y`}>
          <div className="laptop:px-5 mt-5">
            <div className="flex items-center py-2 laptop:py-3">
              <div className="flex items-center w-[42%]">
                <div
                  className={`active:bg-blue-200 w-[80%] text-end text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px]}`}
                >
                  {match?.timA}
                </div>
                <div className="w-[20%] flex justify-center">
                  <Image
                    src={match?.logoA || "/kosong.png"}
                    alt=""
                    width={100}
                    height={100}
                    className="w-[40px]"
                  />
                </div>
              </div>
              <div className="w-[16%] text-center mx-2 font-bold">
                {match?.scoreA !== "-" || match?.scoreB !== "-" ? (
                  <div className="text-[13px] laptop:text-[18px] leading-[11px] px-1 py-2 text-white rounded-md bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/90 to-90%">
                    {match?.scoreA} - {match?.scoreB}
                  </div>
                ) : (
                  <div
                    className={`text-[11px] laptop:text-[16px] laptop:font-bold leading-[11px] p-1 laptop:p-2 border border-stone-300 rounded-md`}
                  >
                    {match?.pukul}
                  </div>
                )}
              </div>
              <div className="flex items-center w-[42%]">
                <div className="w-[20%] flex justify-center">
                  <Image
                    src={match?.logoB || "/kosong.png"}
                    alt=""
                    width={100}
                    height={100}
                    className="w-[40px]"
                  />
                </div>
                <Link
                  href={`/documentation/id?search=${match?.id}`}
                  className={`active:bg-blue-200 w-[80%] text-start text-[11px] leading-[10px] px-2 text-center tracking-wide font-bold laptop:text-[15px]}`}
                >
                  {match?.timB}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between text-center bg-stone-100 p-2 m-2 text-sm">
          <div className="">{match?.hariKe}</div>
          <div className="">{match?.nomorTanding}</div>
        </div>
      </div>
      <div className="my-3">
        <div className="text-center border-[1px] border-slate-300 rounded-md p-3 m-2">
          <p className="bg-stone-100 p-1 m-1 font-bold">Form Images</p>
          <div className="my-4">
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className=""
            />
            <button
              onClick={() => {
                if (fileList.length > 0) {
                  setSubmit("submit");
                } else {
                  setSubmit("");
                }
              }}
              className={`${submit !== "" ? `opacity-50 italic` : ``} mt-5 py-1 px-10 bg-slate-800 rounded-md text-white`}
            >
              {submit !== "" ? `Submitting...` : `Submit`}
            </button>
          </div>
        </div>
        <div
          className={`text-center ${itemUpload.length - 1 == 0 && fileList.length == 0 ? `hidden` : ``}`}
        >
          {itemUpload.length - 1} / {fileList.length}
        </div>
      </div>

      <div className={`${itemDelFix.length > 0 ? `cursor-pointer` : `hidden`}`}>
        <div
          className={`${itemDelFix.length == gambar.length ? `bg-blue-500 text-white` : ``} flex items-center mx-3 my-2`}
          onClick={() => {
            if (itemDelFix.length != gambar.length) {
              setItemDelFix(gambar);
            } else {
              if (itemDelFix.length == gambar.length) {
                setItemDelFix([]);
              } else {
                setItemDelFix(itemDelFix);
              }
            }
          }}
        >
          <div className="">
            {itemDelFix.length == gambar.length ? (
              <MdChecklist size={30} className="text-slate-600" />
            ) : (
              <AiOutlineCloseSquare size={30} className="text-slate-600" />
            )}
          </div>
          <div className="mx-2">
            {itemDelFix.length == gambar.length
              ? `Semua ditandai`
              : `Tandai semua`}
          </div>
        </div>
      </div>
      <div className="m-2 grid grid-cols-2 laptop:grid-cols-10 gap-1">
        {gambar.map((item) => {
          const idItm = itemDelFix.filter((dt) => dt.id === item.id);
          return (
            <div
              className={`${idItm.length > 0 || itemDelFix.length == gambar.length ? `opacity-80 border-[2px] border-blue-700 rounded-md` : ``} text-sm my-1`}
              key={item.id}
              onClick={() => setChecking(item.id)}
            >
              <div className="p-1">
                {/* <Image
                  src={item?.gambar || "/kosong.png"}
                  alt="gambar"
                  width={330}
                  height={330}
                  className="w-[100%] rounded-md"
                /> */}
                <ImageDok
                  src={item?.keyGambar || "/user.jpg"}
                  alt="/user.jpg"
                  width={330}
                  height={330}
                  myClass="w-[100%] rounded-md"
                />
              </div>
              <div className="flex justify-between items-center my-1">
                <div className="p-1 border-[1px] border-slate-300 rounded-md text-[13px] text-center">
                  {rupiah.format(item?.harga || 0)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="laptop:grid laptop:grid-cols-2 laptop:gap-2">
        <div className={`${itemDelFix.length > 0 ? `` : `hidden`}`}>
          <div className="text-center my-3">
            Item : {itemDelFix.length} gambar
          </div>
          <div
            onClick={() => setSubmitDel("del")}
            className={`${submitDel !== "" ? `opacity-50 italic` : ``} bg-slate-800 p-2 my-4 mx-10 rounded-md text-white text-center`}
          >
            <button>{submitDel !== "" ? `Deleting...` : `Delete`}</button>
          </div>
        </div>
        {/* <div
          className={`${itemDelFix.length > 0 ? `m-3 text-center` : `hidden`}`}
        >
          <p>Edit Price</p>
          <div className="flex items-center">
            <div className="w-[70%]">
              <input
                type="number"
                className="border-[1px] border-slate-500 rounded-md p-1"
                placeholder="Price..."
                onChange={(e: any) => setPrice(e.target.value)}
                value={price}
              />
            </div>
            <div
              onClick={() => setSubmitEdit("Edit")}
              className={`${submitEdit !== "" ? `opacity-50 italic` : ``} w-[30%] bg-slate-800 p-2 my-4 mx-10 rounded-md text-white text-center`}
            >
              <button>{submitEdit !== "" ? `Updating...` : `Edit`}</button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ListTeamPage;
