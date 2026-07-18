import CreateForm from "@/components/dashboard/competition/babak/createForm";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataNoTandingById(params.id);

  return (
    <div className="">
      <CreateForm data={data} />
    </div>
  );
};

export default CreateFormPage;
