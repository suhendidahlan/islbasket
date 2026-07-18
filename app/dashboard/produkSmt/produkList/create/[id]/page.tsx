import CreateFormProdukSmt from "@/components/dashboard/produkSmt/produkList/createForm";
import { getDataKategoriProdukSmtById } from "@/components/dashboard/produkSmt/data";
import { redirect } from "next/navigation";

const CreateFormPage = async ({ params }: { params: { id: string } }) => {
  return (
    <div className="">
      <CreateFormProdukSmt idKategori={params.id} />
    </div>
  );
};

export default CreateFormPage;
