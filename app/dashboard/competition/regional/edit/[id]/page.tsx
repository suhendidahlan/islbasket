import { getDataRegionalById } from "@/components/dashboard/competition/regional/data";
import { notFound } from "next/navigation";
import EditForm from "@/components/dashboard/competition/regional/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataRegionalById(params.id);
  if (!data) return notFound;
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Edit Regional</h1>
        <EditForm data={data} />
      </div>
    </div>
  );
};

export default EditPage;
