import CreateForm from "@/components/dashboard/competition/nomorTanding/createForm";
import { getDataRegionalById } from "@/components/dashboard/competition/regional/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const regional: any = await getDataRegionalById(params.id);
  return (
    <div className="">
      <CreateForm regional={regional} />
    </div>
  );
};

export default CreateFormPage;
