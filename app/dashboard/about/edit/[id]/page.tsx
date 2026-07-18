import { notFound } from "next/navigation";
import { getDataAboutById } from "@/components/dashboard/about/data";
import EditAboutUs from "@/components/dashboard/about/editForm";

const EditInfoRegisPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataAboutById(params.id);
  if (!data) return notFound;
  return (
    <div className="">
      <EditAboutUs data={data} />
    </div>
  );
};

export default EditInfoRegisPage;
