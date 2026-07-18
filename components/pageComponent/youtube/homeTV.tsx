import { getDataYoutubeHome } from "@/components/dashboard/youtube/data";
import { youtube } from "@prisma/client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import bgImage2 from "@/public/bgimage2.jpg";

export default function HomeTV({ data }: { data: youtube[] }) {
  return (
    <div className="my-2" style={{ backgroundImage: `url(${bgImage2.src})` }}>
      <div className="px-4 py-8 bg-gradient-to-t from-blue-700/90 from-10% to-sky-500/70 to-90% h-full place-content-end">
        <div className="text-center font-bold text-2xl text-white mb-4">
          ISL TV
        </div>
        {data.map((item: youtube) => (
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
        <div className="text-center text-sm text-white italic my-2">
          <p>Watch our videos on Youtube Channel.</p>
        </div>
        <div className="flex justify-center mt-4">
          <button className="flex justify-center items-center text-white border border-white rounded-md px-4 py-1">
            <Link href={``}>Watch Us</Link>
            <ArrowRight size={20} className="text-white opacity-50" />
          </button>
        </div>
      </div>
    </div>
  );
}
