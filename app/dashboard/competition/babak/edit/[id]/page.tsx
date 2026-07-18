import { notFound } from "next/navigation";
import EditForm from "@/components/dashboard/competition/babak/editForm";
import { getDataBabakById } from "@/components/dashboard/competition/babak/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataBabakById(params.id);
  if (!data) return notFound;
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Edit Babak</h1>
        <EditForm data={data} />
      </div>
    </div>
  );
};

export default EditPage;
