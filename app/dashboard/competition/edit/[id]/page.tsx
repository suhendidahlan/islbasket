import { getDataKompetisiById } from "@/components/dashboard/competition/data";
import { notFound } from "next/navigation";
import EditForm from "@/components/dashboard/competition/edit-form";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataKompetisiById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Competition
        </h1>
        <EditForm data={data} />
      </div>
    </div>
  );
};

export default EditPage;
