import { getDataGroupStageById } from "@/components/dashboard/competition/groupStage/data";
import CreateForm from "@/components/dashboard/klasemen/createForm";
import { getDataTeamsByIdNomorTanding } from "@/components/dashboard/teams/data";
import { redirect } from "next/navigation";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataGroupStageById(params.id);
  if (!data) return redirect("/");
  const teams = await getDataTeamsByIdNomorTanding(data.idNomorTanding);

  return (
    <div className="">
      <CreateForm data={data} teams={teams} />
    </div>
  );
};

export default CreateFormPage;
