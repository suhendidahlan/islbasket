import CreateForm from "@/components/dashboard/matches/game/createForm";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";
import { getDataHariByIdRegional } from "@/components/dashboard/competition/hari/data";
import { getDataBabakByIdNomorTanding } from "@/components/dashboard/competition/babak/data";
import { getDataTeamsByIdNomorTanding } from "@/components/dashboard/teams/data";
import { getDataVenueByIdRegional } from "@/components/dashboard/competition/venue/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const nomorTanding: any = await getDataNoTandingById(params.id);
  const hari = await getDataHariByIdRegional(nomorTanding.idRegional);
  const venue = await getDataVenueByIdRegional(nomorTanding.idRegional);
  const babak = await getDataBabakByIdNomorTanding(params.id);
  const team = await getDataTeamsByIdNomorTanding(params.id);

  return (
    <div className="">
      <CreateForm
        data={nomorTanding}
        hari={hari}
        venue={venue}
        babak={babak}
        team={team}
      />
    </div>
  );
};

export default CreateFormPage;
