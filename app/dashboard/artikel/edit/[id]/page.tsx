import { notFound } from "next/navigation";
import EditForm from "@/components/dashboard/artikel/editForm";
import { getDataArtikelById } from "@/components/dashboard/artikel/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataArtikelById(params.id);
  if (!data) return notFound;
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8 w-full">
        <h1 className="text-2xl font-bold mb-5">Edit Artikel</h1>
        <EditForm data={data} />
      </div>
    </div>
  );
};

export default EditPage;
