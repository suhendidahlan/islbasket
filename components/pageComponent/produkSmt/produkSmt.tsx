import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { rupiah } from "../intl/intl";
import { produkSmt } from "@prisma/client";

const ProdukListSmt = ({ data }: { data: produkSmt[] }) => {
  return (
    <div className={`${data.length == 0 ? `hidden` : ``}`}>
      <div className="px-6 py-2 text-xl font-bold mt-4 italic flex justify-between items-center">
        <p>Latest Product</p>
        <Link href={`/produkSmt?search=all`} className="active:bg-blue-200">
          <FiArrowRight />
        </Link>
      </div>
      <div className="mx-2 flex overflow-x-scroll items-center">
        {data.map((ig) => (
          <div
            className="m-0.5 block text-center min-w-40 rounded-md"
            key={ig.id}
          >
            <div className="p-1">
              <Link href={`/produkSmt/${ig.id}`} className="active:bg-blue-200">
                <Image
                  className="rounded-md laptop:w-[300px] w-[150px]"
                  src={ig.image1}
                  alt={ig.title}
                  width={150}
                  height={150}
                />
              </Link>
            </div>
            <div className="p-1 text-sm active:bg-blue-200">
              <Link href={`/produkSmt/${ig.id}`}>
                <p className="font-bold">{ig.title}</p>
              </Link>
            </div>
            <p className="">{rupiah.format(ig.harga)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProdukListSmt;
