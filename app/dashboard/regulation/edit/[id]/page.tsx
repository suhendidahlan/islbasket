import { notFound } from "next/navigation";
import { getDataDokumenById } from "@/components/dashboard/dokumen/data";
import EditFormRegulasi from "@/components/dashboard/dokumen/editFormRegulasi";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataDokumenById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">Edit Regulasi</h1>
        <EditFormRegulasi data={data} />
      </div>
    </div>
  );
};

export default EditPage;
