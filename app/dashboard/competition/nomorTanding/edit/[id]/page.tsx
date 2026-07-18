import { notFound } from "next/navigation";
import EditForm from "@/components/dashboard/competition/nomorTanding/editForm";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataNoTandingById(params.id);
  if (!data) return notFound;
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">Edit Nomor Tanding</h1>
        <EditForm data={data} />
      </div>
    </div>
  );
};

export default EditPage;
