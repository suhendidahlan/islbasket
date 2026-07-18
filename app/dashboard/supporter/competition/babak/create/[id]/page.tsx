import CreateForm from "@/components/dashboard/supporter/competition/babak/createForm";
import { getDataKompetisiSupById } from "@/components/dashboard/supporter/competition/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataKompetisiSupById(params.id);

  return (
    <div className="">
      <CreateForm data={data} />
    </div>
  );
};

export default CreateFormPage;
