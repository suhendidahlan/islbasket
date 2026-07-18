import CreateForm from "@/components/dashboard/competition/regional/createForm";
import { getDataKompetisiById } from "@/components/dashboard/competition/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const kompetisi = await getDataKompetisiById(params.id);
  return (
    <div className="">
      <CreateForm kompetisi={kompetisi} />
    </div>
  );
};

export default CreateFormPage;
