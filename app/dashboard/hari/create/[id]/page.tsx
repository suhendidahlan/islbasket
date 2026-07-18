import CreateForm from "@/components/dashboard/competition/hari/createForm";
import { getDataRegionalById } from "@/components/dashboard/competition/regional/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataRegionalById(params.id);

  return (
    <div className="">
      <CreateForm data={data} />
    </div>
  );
};

export default CreateFormPage;
