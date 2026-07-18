import { getDataBabakById } from "@/components/dashboard/competition/babak/data";
import CreateForm from "@/components/dashboard/competition/groupStage/createForm";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataBabakById(params.id);
  return (
    <div className="">
      <CreateForm data={data} />
    </div>
  );
};
export default CreateFormPage;
