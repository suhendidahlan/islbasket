import { notFound } from "next/navigation";
import EditForm from "@/components/dashboard/produkSmt/editForm";
import { getDataKategoriProdukSmtById } from "@/components/dashboard/produkSmt/data";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataKategoriProdukSmtById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Kategori Produk SMT
        </h1>
        <EditForm data={data} />
      </div>
    </div>
  );
};

export default EditPage;
