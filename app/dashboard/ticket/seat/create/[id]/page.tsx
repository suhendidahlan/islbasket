import CreateForm from "@/components/dashboard/ticket/kategori/createForm";
import { getDataPertandinganById } from "@/components/dashboard/matches/game/data";
import { redirect } from "next/navigation";
import { getDataVenueTiket } from "@/components/dashboard/ticket/venue/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const pertandingan = await getDataPertandinganById(params.id);
  const venueTiket = await getDataVenueTiket();
  if (!pertandingan) redirect("/");

  return (
    <div className="">
      <CreateForm data={pertandingan} venueTiket={venueTiket} />
    </div>
  );
};

export default CreateFormPage;
