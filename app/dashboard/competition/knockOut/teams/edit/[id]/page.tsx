import { notFound, redirect } from "next/navigation";
import EditForm from "@/components/dashboard/competition/knockOut/teams/editForm";
import { getDataGugurTeamtById } from "@/components/dashboard/competition/knockOut/teams/data";
import { getDataTeamsByIdNomorTanding } from "@/components/dashboard/teams/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataGugurTeamtById(params.id);
  if (!data) return redirect("/");
  const teams = await getDataTeamsByIdNomorTanding(data?.idNomorTanding);
  if (!data) return notFound;
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">upload Image</h1>
        <EditForm data={data} teams={teams} />
      </div>
    </div>
  );
};

export default EditPage;
