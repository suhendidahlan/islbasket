import { notFound } from "next/navigation";
import { getDataKetentuanTiketById } from "@/components/dashboard/ticket/ketentuan/data";
import EditFormKetentuanTiket from "@/components/dashboard/ticket/ketentuan/editForm";

const EditKetentuanTiketPage = async ({
  params,
}: {
  params: { id: string };
}) => {
  const data = await getDataKetentuanTiketById(params.id);
  if (!data) return notFound;
  return (
    <div className="">
      <EditFormKetentuanTiket data={data} />
    </div>
  );
};

export default EditKetentuanTiketPage;
