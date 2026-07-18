import CreateForm from "@/components/dashboard/dance/competition/babak/createForm";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  return (
    <div className="">
      <CreateForm data={params.id} />
    </div>
  );
};

export default CreateFormPage;
