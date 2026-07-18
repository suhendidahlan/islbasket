import { getDataYoutubeHome } from "@/components/dashboard/youtube/data";
import { youtube } from "@prisma/client";

export default function ViewYoutube({ data }: { data: youtube[] }) {
  return (
    <div className="grid grid-cols-1 mx-6 laptop:grid-cols-2 laptop:gap-5">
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
    </div>
  );
}
