"use client";
import { truncate } from "@/components/dashboard/artikel/data";
import { tanggal } from "@/components/pageComponent/intl/intl";
import Navbar from "@/components/pageComponent/navbar/page";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import type { artikel, User } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}

const NewsPage = ({ searchParams }: HomeProps) => {
  const currentPage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "5");
  const [posts, setPosts] = useState<artikel[]>([]);
  const [totalPosts, setTotalPosts] = useState<number>(5);
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [newsFirst, setNewsFirst] = useState<artikel>();

  const fetching = async () => {
    await fetch(`/api/artikel?page=${currentPage}&perPage=${postsPerPage}`)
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

  useEffect(() => {
    fetching();
  }, []);
  return (
    <div className="bg-stone-100">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="p-4 laptop:flex laptop:justify-center laptop:w-[100%]">
        <div className="laptop:w-full">
          <div className="font-bold text-xl laptop:text-2xl my-4">TOP NEWS</div>
          <div className="laptop:flex laptop:justify-between laptop:items-start">
            <div className="laptop:mx-2">
              {newsFirst ? (
                <div className="bg-white rounded-xl overflow-hidden">
                  <div className="flex justify-center ">
                    <Link href={`/news/${newsFirst.id}`}>
                      <Image
                        src={newsFirst.gambar}
                        alt=""
                        width={400}
                        height={400}
                        className="laptop:w-full"
                      />
                    </Link>
                  </div>
                  <div className="p-4">
                    <div className="font-bold active:bg-blue-200">
                      <Link href={`/news/${newsFirst.id}`}>
                        {newsFirst.title}
                      </Link>
                    </div>
                    <p className="text-xs my-2 text-slate-400">
                      {tanggal.format(new Date(newsFirst.createdAt))}
                    </p>
                    <div className="font-thin text-sm active:bg-blue-200">
                      <Link href={`/news/${newsFirst.id}`}>
                        <p
                          dangerouslySetInnerHTML={{
                            __html: truncate(newsFirst.isi),
                          }}
                        ></p>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="">Belum Ada Data</div>
              )}
              <div className="my-4 laptop:grid laptop:grid-cols-2 laptop:gap-2">
                {posts.map((item: artikel) => {
                  const trun = truncate(item.isi);
                  return (
                    <div
                      className="bg-white rounded-xl overflow-hidden my-2"
                      key={item.id}
                    >
                      <div className="flex">
                        <div className="w-[40%]">
                          <Link href={`/news/${item.id}`}>
                            <Image
                              src={item.gambar}
                              alt="news"
                              width={100}
                              height={100}
                              className="w-full active:bg-blue-200"
                            />
                          </Link>
                        </div>
                        <div className="p-2 w-[60%]">
                          <div className="font-bold text-sm active:bg-blue-200">
                            <Link href={`/news/${item.id}`}>{item.title}</Link>
                          </div>
                          <div className="font-thin text-xs italic text-slate-700 active:bg-blue-200">
                            <Link href={`/news/${item.id}`}>
                              <p dangerouslySetInnerHTML={{ __html: trun }}></p>
                            </Link>
                          </div>
                          <p className="text-xs text-slate-400 my-1">
                            {tanggal.format(new Date(item.createdAt))}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
