import { notFound } from "next/navigation";
import EditBoardCom from "@/components/dashboard/about/board/editForm";
import { getDataBoardById } from "@/components/dashboard/about/board/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataBoardById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Board Committee
        </h1>
        <EditBoardCom data={data} />
      </div>
    </div>
  );
};

export default EditPage;
