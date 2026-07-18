import CreateForm from "@/components/dashboard/ticket/venue/createForm";
import { redirect } from "next/navigation";
import { getDataVenueById } from "@/components/dashboard/competition/venue/data";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  const venue = await getDataVenueById(params.id);
  if (!venue) redirect("/");

  return (
    <div className="">
      <CreateForm data={venue} />
    </div>
  );
};

export default CreateFormPage;
