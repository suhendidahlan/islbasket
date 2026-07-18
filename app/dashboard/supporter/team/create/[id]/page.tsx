import { getDataBabakSupById } from "@/components/dashboard/supporter/competition/babak/data";
import CreateForm from "@/components/dashboard/supporter/team/createForm";
import { notFound } from "next/navigation";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataBabakSupById(params.id);
  if (!data) return notFound;

  return (
    <div className="">
      <CreateForm data={data} />
    </div>
  );
};

export default CreateFormPage;
