import CreateForm from "@/components/dashboard/ticket/kategori/createForm";
import { getDataPertandinganById } from "@/components/dashboard/matches/game/data";
import { getDataVenueTiketByIdVenue } from "@/components/dashboard/ticket/venue/data";
import { redirect } from "next/navigation";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const pertandingan = await getDataPertandinganById(params.id);
  if (!pertandingan) return redirect("/");
  const venueTiket = await getDataVenueTiketByIdVenue(pertandingan.idVenue);
  return (
    <div className="">
      <CreateForm data={pertandingan} venueTiket={venueTiket} />
    </div>
  );
};

export default CreateFormPage;
