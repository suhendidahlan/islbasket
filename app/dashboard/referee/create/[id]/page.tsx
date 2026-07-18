import CreateForm from "@/components/dashboard/pemain/createForm";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";
import { getDataKompetisiById } from "@/components/dashboard/competition/data";
import { getDataRegionalById } from "@/components/dashboard/competition/regional/data";
import { getDataTeamById } from "@/components/dashboard/teams/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const team: any = await getDataTeamById(params.id);
  const kompetisi: any = await getDataKompetisiById(team?.idKompetisi);
  const regional: any = await getDataRegionalById(team?.idRegional);
  const noTanding: any = await getDataNoTandingById(team?.idNomorTanding);

  return (
    <CreateForm
      team={team}
      kompetisi={kompetisi}
      regional={regional}
      noTanding={noTanding}
    />
  );
};

export default CreateFormPage;
