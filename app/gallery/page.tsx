"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import type { gambar } from "@prisma/client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}

const NewsPage = ({ searchParams }: HomeProps) => {
  const currentPage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "5");
  const [posts, setPosts] = useState<gambar[]>([]);
  const [totalPosts, setTotalPosts] = useState<number>(20);
  const [session, setSession] = useState<any>();
  const [newsFirst, setNewsFirst] = useState<gambar>();

  const fetching = async () => {
    await fetch(`/api/gallery?page=${currentPage}&perPage=${postsPerPage}`)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setPosts(data.posts);
        setTotalPosts(data.totalPosts);
        setSession(data.session);
        setNewsFirst(data.newsFirst);
      });
  };

  const user = session?.user;
  const role = user ? user.role : "user";

  useEffect(() => {
    fetching();
  }, []);

  const handleDownload = () => {
    // 1. Data yang akan dimasukkan ke dalam file
    const fileContent = "Halo, ini adalah isi dari file yang di-download!";

    // 2. Buat objek Blob
    const blob = new Blob([fileContent], { type: "text/plain" });

    // 3. Buat URL sementara untuk Blob tersebut
    const url = URL.createObjectURL(blob);

    // 4. Buat elemen anchor (<a>)
    const link = document.createElement("a");
    link.href = url;
    link.download = "dokumen-baru.txt"; // Nama file hasil download
    document.body.appendChild(link);
    link.click();

    // 5. Bersihkan memori dan hapus elemen
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // const bucket = `${process.env.NEO_STORAGE_BUCKET}`;
  //     const myFile = {
  //       key: imgDown,
  //       bucket,
  //     };

  const [imgDown, setImgDown] = useState("");
  const [res, setRes] = useState("");
  useEffect(() => {
    const fetchImg = async (url: string) => {
      const data = await fetch(url);
      const response = await data.blob();
      console.log(response);

      // 3. Buat URL sementara untuk Blob tersebut
      const myUrl = URL.createObjectURL(response);
      const link = document.createElement("a");
      link.href = myUrl;
      link.setAttribute("download", `${imgDown}`); // Forces download instead of opening in browser
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setImgDown("");
      setRes("");
    };
    if (imgDown !== "") {
      fetchImg(`/api/gallery/s3ClientNew?key=${imgDown}`);
    }
  }, [imgDown]);

  // useEffect(() => {
  //   if (res !== "") {
  //     const blob = res.blob()

  //     // 3. Buat URL sementara untuk Blob tersebut
  //     const url = URL.createObjectURL(blob);
  //     const link = document.createElement("a");
  //     link.href = url;
  //     link.setAttribute("download", `${imgDown}`); // Forces download instead of opening in browser
  //     document.body.appendChild(link);
  //     link.click();
  //     document.body.removeChild(link);
  //     setImgDown("");
  //     setRes("");
  //   }
  // }, [res]);

  return (
    <div className="bg-stone-100">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="p-4 laptop:flex laptop:justify-center">
        <div className="laptop:w-[85%]">
          <div className="font-bold text-xl laptop:text-2xl my-4">
            TOP GALLERY
          </div>
          <div className="laptop:flex laptop:justify-between laptop:items-start">
            <div className="laptop:w-1/2 laptop:mx-2">
              {newsFirst ? (
                <div className="bg-white rounded-xl overflow-hidden">
                  <div
                    className="flex justify-center"
                    onClick={() => setImgDown(newsFirst.keyImage)}
                  >
                    <Image
                      src={newsFirst.image}
                      alt=""
                      width={400}
                      height={400}
                      className="laptop:w-full"
                    />
                  </div>
                </div>
              ) : (
                <div className="">Belum Ada Data</div>
              )}
              <div className="my-4 grid laptop:grid laptop:grid-cols-4 laptop:gap-2 grid-cols-2">
                {posts.map((item: gambar) => (
                  <div
                    className="rounded-sm"
                    key={item.id}
                    onClick={() => setImgDown(item.keyImage)}
                  >
                    <Image
                      src={item.image}
                      alt="news"
                      width={100}
                      height={100}
                      className="w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8">
            <PaginationWithLinks
              page={currentPage}
              pageSize={postsPerPage}
              totalCount={totalPosts}
              pageSizeSelectOptions={{
                pageSizeOptions: [5, 10, 25, 50],
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
