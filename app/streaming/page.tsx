"use client";
import Navbar from "@/components/pageComponent/navbar/page";
import { PaginationWithLinks } from "@/components/pageComponent/pagination/paginationLink";
import type { youtube } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface HomeProps {
  searchParams: { [key: string]: string | undefined };
}

const NewsPage = ({ searchParams }: HomeProps) => {
  const currentPage = parseInt((searchParams.page as string) || "1");
  const postsPerPage = parseInt((searchParams.pageSize as string) || "5");
  const [posts, setPosts] = useState<youtube[]>([]);
  const [totalPosts, setTotalPosts] = useState<number>(5);
  const [session, setSession] = useState<any>();

  const fetching = async () => {
    await fetch(
      `/api/content/streaming?page=${currentPage}&perPage=${postsPerPage}`,
    )
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setPosts(data.posts);
        setTotalPosts(data.totalPosts);
        setSession(data.session);
      });
  };

  const user = session?.user;
  const role = user ? user.role : "user";

  useEffect(() => {
    fetching();
  }, []);
  return (
    <div className="bg-stone-100">
      <Navbar data={user} role={role} />
      <div className="h-20 laptop:h-24"></div>
      <div className="p-4 laptop:flex laptop:justify-center laptop:w-[100%]">
        <div className="laptop:w-full">
          <div className="font-bold text-xl laptop:text-2xl my-4">
            FULL MATCHES
          </div>
          <div className="laptop:flex laptop:justify-between laptop:items-start">
            <div className="laptop:mx-2">
              <div className="grid grid-cols-1 mx-6 laptop:grid-cols-2 laptop:gap-5">
                {posts.map((item: youtube) => (
                  <div className="" key={item.id}>
                    <iframe
                      className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
                      width="560"
                      height="290"
                      src={item.kode}
                      title="YouTube video player"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                      allowFullScreen
                    ></iframe>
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
