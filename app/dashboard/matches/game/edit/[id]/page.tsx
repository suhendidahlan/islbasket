import { notFound } from "next/navigation";
import EditForm from "@/components/dashboard/matches/game/editForm";
import { getDataPertandinganById } from "@/components/dashboard/matches/game/data";
import { getDataTeamsByIdNomorTanding } from "@/components/dashboard/teams/data";
import { getDataVenueByIdRegional } from "@/components/dashboard/competition/venue/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataPertandinganById(params.id);
  if (!data) return notFound;
  const team = await getDataTeamsByIdNomorTanding(data.idNomorTanding);
  const venue = await getDataVenueByIdRegional(data.idRegional);
  return (
    <div className="min-h-screen flex items-center justify-center br-slate-100">
      <div className="bg-white rounded-sm shadow p-8">
        <h1 className="text-2xl font-bold mb-5">upload Image</h1>
        <EditForm data={data} team={team} venue={venue} />
      </div>
    </div>
  );
};

export default EditPage;
