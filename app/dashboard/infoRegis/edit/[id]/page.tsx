import { getDataInfoRegisById } from "@/components/dashboard/registration/infoRegis/data";
import { notFound } from "next/navigation";
import EditInfoRegis from "@/components/dashboard/registration/infoRegis/editForm";

const EditInfoRegisPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataInfoRegisById(params.id);
  if (!data) return notFound;
  return (
    <div className="">
      <EditInfoRegis data={data} />
    </div>
  );
};

export default EditInfoRegisPage;
