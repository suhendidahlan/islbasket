import { notFound } from "next/navigation";
import EditForm from "@/components/dashboard/supporter/team/result/editForm";
import { getDataNilaiSupById } from "@/components/dashboard/supporter/team/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataNilaiSupById(params.id);
  if (!data) return notFound;
  return (
    <div className="m-4">
      <h1 className="text-2xl font-bold mb-5">RESULT</h1>
      <div className="">
        <div className="border-b mb-4 text-sm pb-2">
          <div className="">Nama Tim : {data.namaTim}</div>
          <div className="">Sekolah : {data.sekolah}</div>
        </div>
        <EditForm data={data} />
      </div>
    </div>
  );
};

export default EditPage;
