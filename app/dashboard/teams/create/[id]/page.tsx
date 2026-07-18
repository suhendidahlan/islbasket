import CreateForm from "@/components/dashboard/teams/createForm";
import { getDataNoTandingById } from "@/components/dashboard/competition/nomorTanding/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const noTanding: any = await getDataNoTandingById(params.id);
  return <CreateForm noTanding={noTanding} />;
};

export default CreateFormPage;
