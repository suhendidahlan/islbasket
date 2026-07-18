import { getDataBabakDanceById } from "@/components/dashboard/dance/competition/babak/data";
import CreateForm from "@/components/dashboard/dance/team/createForm";
import { notFound } from "next/navigation";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataBabakDanceById(params.id);
  if (!data) return notFound;

  return (
    <div className="">
      <CreateForm data={data} />
    </div>
  );
};

export default CreateFormPage;
