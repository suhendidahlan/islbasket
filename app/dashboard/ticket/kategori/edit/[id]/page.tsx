import { notFound } from "next/navigation";
import EditFormKategoriTiket from "@/components/dashboard/ticket/kategori/editForm";
import { getDataKategoriTiketById } from "@/components/dashboard/ticket/kategori/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataKategoriTiketById(params.id);
  if (!data) return notFound;
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">upload Image</h1>
        <EditFormKategoriTiket data={data} />
      </div>
    </div>
  );
};

export default EditPage;
