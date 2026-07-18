import { getDataBabakById } from "@/components/dashboard/competition/babak/data";
import CreateForm from "@/components/dashboard/competition/knockOut/createForm";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataBabakById(params.id);

  return (
    <div className="">
      <CreateForm data={data} />
    </div>
  );
};

export default CreateFormPage;
