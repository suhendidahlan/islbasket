import React from "react";
import Image from "next/image";
import Link from "next/link";
import { aboutus } from "@prisma/client";
import { DeleteButtonAbout } from "@/components/dashboard/about/button";
import { getDataAbout } from "@/components/dashboard/about/data";

export const dynamic = "force-dynamic";

const AboutUsPage = async () => {
  const about = await getDataAbout();
  return (
    <div className="">
      <div className="">
        <div className="flex justify-between m-4">
          <div className="text-center font-bold">ABOUT US</div>
          <Link
            href={`/dashboard/about/create`}
            className="px-2 bg-green-300 rounded-md"
          >
            Create
          </Link>
        </div>
        <div className="m-4">
          {about.map((item: aboutus) => (
            <div className=" " key={item.id}>
              <h2 className="font-bold mb-2">{item.title}</h2>
              <div className="text-sm text-justify">
                <p dangerouslySetInnerHTML={{ __html: item.isi }}></p>
              </div>
              <div className="flex items-center justify-between">
                <Link
                  href={`/dashboard/about/edit/${item.id}`}
                  className="text-sm bg-gray-50 rounded-bl-md w-full hover:bg-gray-100 text-center mx-1"
                >
                  Edit
                </Link>
                <DeleteButtonAbout id={item.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
