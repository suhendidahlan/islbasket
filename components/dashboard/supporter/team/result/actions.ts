"use server";
import { z } from "zod";
import { del, put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDataNilaiSupById } from "../data";
import { number } from "@/components/pageComponent/intl/intl";

//SCHEMA

const EditSchema = z.object({
  ytKode: z.string(),

  musikalitasN: z.string().min(1),
  lirikN: z.string().min(1),
  originalitasN: z.string().min(1),
  jumlahN: z.string().min(1),
  //
  artistikN: z.string().min(1),
  keragamanN: z.string().min(1),
  maskotN: z.string().min(1),
  //
  bernyanyiN: z.string().min(1),
  tabuhanN: z.string().min(1),
  tepukanN: z.string().min(1),
  aksiKoreoN: z.string().min(1),
  dressCodeN: z.string().min(1),
  //
  barisanN: z.string().min(1),
  //
  kehadiranN: z.string().min(1),
  //
  panitiaN: z.string().min(1),
  suporterLawanN: z.string().min(1),
  actionN: z.string().min(1),
  //
  luarN: z.string().min(1),
  dalamN: z.string().min(1),
  //
  konsistensiN: z.string().min(1),
  //
  kVoteP: z.coerce.number(),
  pVoteP: z.coerce.number(),
});

//RESULT

//Update Image

export const updateData = async (
  id: string,
  prevState: unknown,
  formData: FormData
) => {
  const validatedFields = EditSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const data = await getDataNilaiSupById(id);
  if (!data) return { message: "No Data Found" };

  const {
    ytKode,
    musikalitasN,
    lirikN,
    originalitasN,
    jumlahN,
    artistikN,
    keragamanN,
    maskotN,
    bernyanyiN,
    tabuhanN,
    tepukanN,
    aksiKoreoN,
    dressCodeN,
    barisanN,
    kehadiranN,
    panitiaN,
    suporterLawanN,
    actionN,
    luarN,
    dalamN,
    konsistensiN,
    kVoteP,
    pVoteP,
  } = validatedFields.data;

  let musikalitas: number;
  let musikalitasP: number;
  if (musikalitasN === "A") {
    musikalitasP = 15;
    musikalitas = (musikalitasP / 210) * 100 * 0.3;
  } else if (musikalitasN === "B") {
    musikalitasP = 12;
    musikalitas = (musikalitasP / 210) * 100 * 0.3;
  } else if (musikalitasN === "C") {
    musikalitasP = 10;
    musikalitas = (musikalitasP / 210) * 100 * 0.3;
  } else if (musikalitasN === "D") {
    musikalitasP = 7;
    musikalitas = (musikalitasP / 210) * 100 * 0.3;
  } else if (musikalitasN === "E") {
    musikalitasP = 5;
    musikalitas = (musikalitasP / 210) * 100 * 0.3;
  } else {
    musikalitasP = 0;
    musikalitas = 0;
  }

  let lirik: number;
  let lirikP: number;
  if (lirikN === "A") {
    lirikP = 10;
    lirik = (lirikP / 210) * 100 * 0.3;
  } else if (lirikN === "B") {
    lirikP = 9;
    lirik = (lirikP / 210) * 100 * 0.3;
  } else if (lirikN === "C") {
    lirikP = 7;
    lirik = (lirikP / 210) * 100 * 0.3;
  } else if (lirikN === "D") {
    lirikP = 5;
    lirik = (lirikP / 210) * 100 * 0.3;
  } else if (lirikN === "E") {
    lirikP = 3;
    lirik = (lirikP / 210) * 100 * 0.3;
  } else {
    lirikP = 0;
    lirik = 0;
  }

  let originalitas: number;
  let originalitasP: number;
  if (originalitasN === "A") {
    originalitasP = 10;
    originalitas = (originalitasP / 210) * 100 * 0.3;
  } else if (originalitasN === "B") {
    originalitasP = 9;
    originalitas = (originalitasP / 210) * 100 * 0.3;
  } else if (originalitasN === "C") {
    originalitasP = 7;
    originalitas = (originalitasP / 210) * 100 * 0.3;
  } else if (originalitasN === "D") {
    originalitasP = 5;
    originalitas = (originalitasP / 210) * 100 * 0.3;
  } else if (originalitasN === "E") {
    originalitasP = 3;
    originalitas = (originalitasP / 210) * 100 * 0.3;
  } else {
    originalitasP = 0;
    originalitas = 0;
  }

  let jumlah: number;
  let jumlahP: number;
  if (jumlahN === "A") {
    jumlahP = 5;
    jumlah = (jumlahP / 210) * 100 * 0.3;
  } else if (jumlahN === "B") {
    jumlahP = 4;
    jumlah = (jumlahP / 210) * 100 * 0.3;
  } else if (jumlahN === "C") {
    jumlahP = 3;
    jumlah = (jumlahP / 210) * 100 * 0.3;
  } else if (jumlahN === "D") {
    jumlahP = 2;
    jumlah = (jumlahP / 210) * 100 * 0.3;
  } else if (jumlahN === "E") {
    jumlahP = 1;
    jumlah = (jumlahP / 210) * 100 * 0.3;
  } else {
    jumlahP = 0;
    jumlah = 0;
  }

  let artistik: number;
  let artistikP: number;
  if (artistikN === "A") {
    artistikP = 20;
    artistik = (artistikP / 210) * 100 * 0.3;
  } else if (artistikN === "B") {
    artistikP = 15;
    artistik = (artistikP / 210) * 100 * 0.3;
  } else if (artistikN === "C") {
    artistikP = 13;
    artistik = (artistikP / 210) * 100 * 0.3;
  } else if (artistikN === "D") {
    artistikP = 9;
    artistik = (artistikP / 210) * 100 * 0.3;
  } else if (artistikN === "E") {
    artistikP = 7;
    artistik = (artistikP / 210) * 100 * 0.3;
  } else {
    artistikP = 0;
    artistik = 0;
  }

  let keragaman: number;
  let keragamanP: number;
  if (keragamanN === "A") {
    keragamanP = 20;
    keragaman = (keragamanP / 210) * 100 * 0.3;
  } else if (keragamanN === "B") {
    keragamanP = 15;
    keragaman = (keragamanP / 210) * 100 * 0.3;
  } else if (keragamanN === "C") {
    keragamanP = 13;
    keragaman = (keragamanP / 210) * 100 * 0.3;
  } else if (keragamanN === "D") {
    keragamanP = 9;
    keragaman = (keragamanP / 210) * 100 * 0.3;
  } else if (keragamanN === "E") {
    keragamanP = 7;
    keragaman = (keragamanP / 210) * 100 * 0.3;
  } else {
    keragamanP = 0;
    keragaman = 0;
  }

  let maskot: number;
  let maskotP: number;
  if (maskotN === "A") {
    maskotP = 10;
    maskot = (maskotP / 210) * 100 * 0.3;
  } else if (maskotN === "B") {
    maskotP = 9;
    maskot = (maskotP / 210) * 100 * 0.3;
  } else if (maskotN === "C") {
    maskotP = 7;
    maskot = (maskotP / 210) * 100 * 0.3;
  } else if (maskotN === "D") {
    maskotP = 5;
    maskot = (maskotP / 210) * 100 * 0.3;
  } else if (maskotN === "E") {
    maskotP = 3;
    maskot = (maskotP / 210) * 100 * 0.3;
  } else {
    maskotP = 0;
    maskot = 0;
  }

  let bernyanyi: number;
  let bernyanyiP: number;
  if (bernyanyiN === "A") {
    bernyanyiP = 20;
    bernyanyi = (bernyanyiP / 210) * 100 * 0.3;
  } else if (bernyanyiN === "B") {
    bernyanyiP = 15;
    bernyanyi = (bernyanyiP / 210) * 100 * 0.3;
  } else if (bernyanyiN === "C") {
    bernyanyiP = 13;
    bernyanyi = (bernyanyiP / 210) * 100 * 0.3;
  } else if (bernyanyiN === "D") {
    bernyanyiP = 9;
    bernyanyi = (bernyanyiP / 210) * 100 * 0.3;
  } else if (bernyanyiN === "E") {
    bernyanyiP = 7;
    bernyanyi = (bernyanyiP / 210) * 100 * 0.3;
  } else {
    bernyanyiP = 0;
    bernyanyi = 0;
  }

  let tabuhan: number;
  let tabuhanP: number;
  if (tabuhanN === "A") {
    tabuhanP = 15;
    tabuhan = (tabuhanP / 210) * 100 * 0.3;
  } else if (tabuhanN === "B") {
    tabuhanP = 12;
    tabuhan = (tabuhanP / 210) * 100 * 0.3;
  } else if (tabuhanN === "C") {
    tabuhanP = 10;
    tabuhan = (tabuhanP / 210) * 100 * 0.3;
  } else if (tabuhanN === "D") {
    tabuhanP = 7;
    tabuhan = (tabuhanP / 210) * 100 * 0.3;
  } else if (tabuhanN === "E") {
    tabuhanP = 5;
    tabuhan = (tabuhanP / 210) * 100 * 0.3;
  } else {
    tabuhanP = 0;
    tabuhan = 0;
  }

  let tepukan: number;
  let tepukanP: number;
  if (tepukanN === "A") {
    tepukanP = 10;
    tepukan = (tepukanP / 210) * 100 * 0.3;
  } else if (tepukanN === "B") {
    tepukanP = 9;
    tepukan = (tepukanP / 210) * 100 * 0.3;
  } else if (tepukanN === "C") {
    tepukanP = 7;
    tepukan = (tepukanP / 210) * 100 * 0.3;
  } else if (tepukanN === "D") {
    tepukanP = 5;
    tepukan = (tepukanP / 210) * 100 * 0.3;
  } else if (tepukanN === "E") {
    tepukanP = 3;
    tepukan = (tepukanP / 210) * 100 * 0.3;
  } else {
    tepukanP = 0;
    tepukan = 0;
  }

  let aksiKoreo: number;
  let aksiKoreoP: number;
  if (aksiKoreoN === "A") {
    aksiKoreoP = 15;
    aksiKoreo = (aksiKoreoP / 210) * 100 * 0.3;
  } else if (aksiKoreoN === "B") {
    aksiKoreoP = 12;
    aksiKoreo = (aksiKoreoP / 210) * 100 * 0.3;
  } else if (aksiKoreoN === "C") {
    aksiKoreoP = 10;
    aksiKoreo = (aksiKoreoP / 210) * 100 * 0.3;
  } else if (aksiKoreoN === "D") {
    aksiKoreoP = 7;
    aksiKoreo = (aksiKoreoP / 210) * 100 * 0.3;
  } else if (aksiKoreoN === "E") {
    aksiKoreoP = 5;
    aksiKoreo = (aksiKoreoP / 210) * 100 * 0.3;
  } else {
    aksiKoreoP = 0;
    aksiKoreo = 0;
  }

  let dressCode: number;
  let dressCodeP: number;
  if (dressCodeN === "A") {
    dressCodeP = 20;
    dressCode = (dressCodeP / 210) * 100 * 0.3;
  } else if (dressCodeN === "B") {
    dressCodeP = 15;
    dressCode = (dressCodeP / 210) * 100 * 0.3;
  } else if (dressCodeN === "C") {
    dressCodeP = 13;
    dressCode = (dressCodeP / 210) * 100 * 0.3;
  } else if (dressCodeN === "D") {
    dressCodeP = 9;
    dressCode = (dressCodeP / 210) * 100 * 0.3;
  } else if (dressCodeN === "E") {
    dressCodeP = 7;
    dressCode = (dressCodeP / 210) * 100 * 0.3;
  } else {
    dressCodeP = 0;
    dressCode = 0;
  }

  let barisan: number;
  let barisanP: number;
  if (barisanN === "A") {
    barisanP = 20;
    barisan = (barisanP / 210) * 100 * 0.3;
  } else if (barisanN === "B") {
    barisanP = 15;
    barisan = (barisanP / 210) * 100 * 0.3;
  } else if (barisanN === "C") {
    barisanP = 13;
    barisan = (barisanP / 210) * 100 * 0.3;
  } else if (barisanN === "D") {
    barisanP = 9;
    barisan = (barisanP / 210) * 100 * 0.3;
  } else if (barisanN === "E") {
    barisanP = 7;
    barisan = (barisanP / 210) * 100 * 0.3;
  } else {
    barisanP = 0;
    barisan = 0;
  }

  let kehadiran: number;
  let kehadiranP: number;
  if (kehadiranN === "A") {
    kehadiranP = 20;
    kehadiran = (kehadiranP / 210) * 100 * 0.3;
  } else if (kehadiranN === "B") {
    kehadiranP = 15;
    kehadiran = (kehadiranP / 210) * 100 * 0.3;
  } else if (kehadiranN === "C") {
    kehadiranP = 13;
    kehadiran = (kehadiranP / 210) * 100 * 0.3;
  } else if (kehadiranN === "D") {
    kehadiranP = 9;
    kehadiran = (kehadiranP / 210) * 100 * 0.3;
  } else if (kehadiranN === "E") {
    kehadiranP = 7;
    kehadiran = (kehadiranP / 210) * 100 * 0.3;
  } else {
    kehadiranP = 0;
    kehadiran = 0;
  }

  let panitia: number;
  let panitiaP: number;
  if (panitiaN === "A") {
    panitiaP = 100;
    panitia = (panitiaP / 300) * 100 * 0.3;
  } else if (panitiaN === "B") {
    panitiaP = 80;
    panitia = (panitiaP / 300) * 100 * 0.3;
  } else if (panitiaN === "C") {
    panitiaP = 60;
    panitia = (panitiaP / 300) * 100 * 0.3;
  } else if (panitiaN === "D") {
    panitiaP = 40;
    panitia = (panitiaP / 300) * 100 * 0.3;
  } else if (panitiaN === "E") {
    panitiaP = 20;
    panitia = (panitiaP / 300) * 100 * 0.3;
  } else {
    panitiaP = 0;
    panitia = 0;
  }

  let suporterLawan: number;
  let suporterLawanP: number;
  if (suporterLawanN === "A") {
    suporterLawanP = 100;
    suporterLawan = (suporterLawanP / 300) * 100 * 0.3;
  } else if (suporterLawanN === "B") {
    suporterLawanP = 80;
    suporterLawan = (suporterLawanP / 300) * 100 * 0.3;
  } else if (suporterLawanN === "C") {
    suporterLawanP = 60;
    suporterLawan = (suporterLawanP / 300) * 100 * 0.3;
  } else if (suporterLawanN === "D") {
    suporterLawanP = 40;
    suporterLawan = (suporterLawanP / 300) * 100 * 0.3;
  } else if (suporterLawanN === "E") {
    suporterLawanP = 20;
    suporterLawan = (suporterLawanP / 300) * 100 * 0.3;
  } else {
    suporterLawanP = 0;
    suporterLawan = 0;
  }

  let action: number;
  let actionP: number;
  if (actionN === "A") {
    actionP = 100;
    action = (actionP / 300) * 100 * 0.3;
  } else if (actionN === "B") {
    actionP = 80;
    action = (actionP / 300) * 100 * 0.3;
  } else if (actionN === "C") {
    actionP = 60;
    action = (actionP / 300) * 100 * 0.3;
  } else if (actionN === "D") {
    actionP = 40;
    action = (actionP / 300) * 100 * 0.3;
  } else if (actionN === "E") {
    actionP = 20;
    action = (actionP / 300) * 100 * 0.3;
  } else {
    actionP = 0;
    action = 0;
  }

  let luar: number;
  let luarP: number;
  if (luarN === "A") {
    luarP = 100;
    luar = (luarP / 200) * 100 * 0.1;
  } else if (luarN === "B") {
    luarP = 80;
    luar = (luarP / 200) * 100 * 0.1;
  } else if (luarN === "C") {
    luarP = 60;
    luar = (luarP / 200) * 100 * 0.1;
  } else if (luarN === "D") {
    luarP = 40;
    luar = (luarP / 200) * 100 * 0.1;
  } else if (luarN === "E") {
    luarP = 20;
    luar = (luarP / 200) * 100 * 0.1;
  } else {
    luarP = 0;
    luar = 0;
  }

  let dalam: number;
  let dalamP: number;
  if (dalamN === "A") {
    dalamP = 100;
    dalam = (dalamP / 200) * 100 * 0.1;
  } else if (dalamN === "B") {
    dalamP = 80;
    dalam = (dalamP / 200) * 100 * 0.1;
  } else if (dalamN === "C") {
    dalamP = 60;
    dalam = (dalamP / 200) * 100 * 0.1;
  } else if (dalamN === "D") {
    dalamP = 40;
    dalam = (dalamP / 200) * 100 * 0.1;
  } else if (dalamN === "E") {
    dalamP = 20;
    dalam = (dalamP / 200) * 100 * 0.1;
  } else {
    dalamP = 0;
    dalam = 0;
  }

  let konsistensi: number;
  let konsistensiP: number;
  if (konsistensiN === "A") {
    konsistensiP = 100;
    konsistensi = (konsistensiP / 100) * 100 * 0.1;
  } else if (konsistensiN === "B") {
    konsistensiP = 80;
    konsistensi = (konsistensiP / 100) * 100 * 0.1;
  } else if (konsistensiN === "C") {
    konsistensiP = 60;
    konsistensi = (konsistensiP / 100) * 100 * 0.1;
  } else if (konsistensiN === "D") {
    konsistensiP = 40;
    konsistensi = (konsistensiP / 100) * 100 * 0.1;
  } else if (konsistensiN === "E") {
    konsistensiP = 20;
    konsistensi = (konsistensiP / 100) * 100 * 0.1;
  } else {
    konsistensiP = 0;
    konsistensi = 0;
  }

  const kVote: number = (kVoteP / 100) * 100 * 0.1;
  const pVote: number = (pVoteP / 100) * 100 * 0.1;

  const total: number =
    musikalitas +
    lirik +
    originalitas +
    jumlah +
    artistik +
    keragaman +
    maskot +
    bernyanyi +
    tabuhan +
    tepukan +
    aksiKoreo +
    dressCode +
    barisan +
    kehadiran +
    panitia +
    suporterLawan +
    action +
    luar +
    dalam +
    konsistensi +
    kVote +
    pVote;

  try {
    await prisma.nilaiSup.update({
      data: {
        performYt: ytKode,
        musikalitas,
        musikalitasN,
        musikalitasP,
        lirik,
        lirikN,
        lirikP,
        originalitas,
        originalitasN,
        originalitasP,
        jumlah,
        jumlahN,
        jumlahP,
        artistik,
        artistikN,
        artistikP,
        keragaman,
        keragamanN,
        keragamanP,
        maskot,
        maskotN,
        maskotP,
        bernyanyi,
        bernyanyiN,
        bernyanyiP,
        tabuhan,
        tabuhanN,
        tabuhanP,
        tepukan,
        tepukanN,
        tepukanP,
        aksiKoreo,
        aksiKoreoN,
        aksiKoreoP,
        dressCode,
        dressCodeN,
        dressCodeP,
        barisan,
        barisanN,
        barisanP,
        kehadiran,
        kehadiranN,
        kehadiranP,
        panitia,
        panitiaN,
        panitiaP,
        suporterLawan,
        suporterLawanN,
        suporterLawanP,
        action,
        actionN,
        actionP,
        luar,
        luarN,
        luarP,
        dalam,
        dalamN,
        dalamP,
        konsistensi,
        konsistensiN,
        konsistensiP,
        kVote,
        kVoteP,
        pVote,
        pVoteP,
        total,
      },
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to update data" };
  }
  revalidatePath("/");
};

//DELETE

//Delete Image

export const deleteData = async (id: string) => {
  const data = await getDataNilaiSupById(id);
  if (!data) return { message: "No data found" };
  await del(data.logo);
  await del(data.gambar);

  try {
    await prisma.nilaiSup.delete({
      where: { id },
    });
  } catch (error) {
    return { message: "Failed to delete data" };
  }
  revalidatePath("/");
};
