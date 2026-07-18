"use client";
import { updateData } from "@/components/dashboard/supporter/team/result/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/supporter/team/result/button";
import type { nilaiSup } from "@prisma/client";
import { number } from "@/components/pageComponent/intl/intl";

const EditForm = ({ data }: { data: nilaiSup }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null,
  );
  return (
    <form action={formAction}>
      <input
        type="text"
        name="idKompetisi"
        className="hidden"
        defaultValue={data.idKompetisi}
      />
      <input
        type="text"
        name="idBabak"
        className="hidden"
        defaultValue={data.idBabak}
      />
      <div className="text-sm">
        <div className="font-bold p-2 bg-slate-100">Chant / Song</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">1.</p>
          <p className="p-1 w-[40%] m-1">Musikalitas</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.musikalitasP}</p>
            <p className="p-1">{data.musikalitas.toFixed(2)}</p>
          </div>
          <select
            name="musikalitasN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.musikalitasN === null ? "-" : data.musikalitasN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">2.</p>
          <p className="p-1 w-[40%] m-1">Lirik / Bahasa</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.lirikP}</p>
            <p className="p-1">{data.lirik.toFixed(2)}</p>
          </div>
          <select
            name="lirikN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.lirikN === null ? "-" : data.lirikN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">3.</p>
          <p className="p-1 w-[40%] m-1">Originalitas</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.originalitasP}</p>
            <p className="p-1">{data.originalitas.toFixed(2)}</p>
          </div>
          <select
            name="originalitasN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={
              data.originalitasN === null ? "-" : data.originalitasN
            }
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">4.</p>
          <p className="p-1 w-[40%] m-1">Kuantitas</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.jumlahP}</p>
            <p className="p-1">{data.jumlah.toFixed(2)}</p>
          </div>
          <select
            name="jumlahN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.jumlahN === null ? "-" : data.jumlahN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="font-bold p-2 bg-slate-100">Choreo</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">5.</p>
          <p className="p-1 w-[40%] m-1">Artistik</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.artistikP}</p>
            <p className="p-1">{data.artistik.toFixed(2)}</p>
          </div>
          <select
            name="artistikN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.artistikN === null ? "-" : data.artistikN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">6.</p>
          <p className="p-1 w-[40%] m-1">Keragaman</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.keragamanP}</p>
            <p className="p-1">{data.keragaman.toFixed(2)}</p>
          </div>
          <select
            name="keragamanN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.keragamanN === null ? "-" : data.keragamanN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">7.</p>
          <p className="p-1 w-[40%] m-1">Maskot</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.maskotP}</p>
            <p className="p-1">{data.maskot.toFixed(2)}</p>
          </div>
          <select
            name="maskotN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.maskotN === null ? "-" : data.maskotN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="font-bold p-2 bg-slate-100">Kekompakan</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">8.</p>
          <p className="p-1 w-[40%] m-1">Bernyanyi</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.bernyanyiP}</p>
            <p className="p-1">{data.bernyanyi.toFixed(2)}</p>
          </div>
          <select
            name="bernyanyiN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.bernyanyiN === null ? "-" : data.bernyanyiN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">9.</p>
          <p className="p-1 w-[40%] m-1">Tabuhan Drumb</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.tabuhanP}</p>
            <p className="p-1">{data.tabuhan.toFixed(2)}</p>
          </div>
          <select
            name="tabuhanN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.tabuhanN === null ? "-" : data.tabuhanN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">10.</p>
          <p className="p-1 w-[40%] m-1">Tepukan Tangan</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.tepukanP}</p>
            <p className="p-1">{data.tepukan.toFixed(2)}</p>
          </div>
          <select
            name="tepukanN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.tepukanN === null ? "-" : data.tepukanN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">11.</p>
          <p className="p-1 w-[40%] m-1">Aksi Koreo</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.aksiKoreoP}</p>
            <p className="p-1">{data.aksiKoreo.toFixed(2)}</p>
          </div>
          <select
            name="aksiKoreoN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.aksiKoreoN === null ? "-" : data.aksiKoreoN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">12.</p>
          <p className="p-1 w-[40%] m-1">Dress Code</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.dressCodeP}</p>
            <p className="p-1">{data.dressCode.toFixed(2)}</p>
          </div>
          <select
            name="dressCodeN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.dressCodeN === null ? "-" : data.dressCodeN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="font-bold p-2 bg-slate-100">Kerapihan</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">13.</p>
          <p className="p-1 w-[40%] m-1">Barisan Tribun</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.barisanP}</p>
            <p className="p-1">{data.barisan.toFixed(2)}</p>
          </div>
          <select
            name="barisanN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.barisanN === null ? "-" : data.barisanN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="font-bold p-2 bg-slate-100">Kehadiran</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">14.</p>
          <p className="p-1 w-[40%] m-1">Kuantiti Hadir</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.kehadiranP}</p>
            <p className="p-1">{data.kehadiran.toFixed(2)}</p>
          </div>
          <select
            name="kehadiranN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.kehadiranN === null ? "-" : data.kehadiranN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="font-bold p-2 bg-slate-100">Respect</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">15.</p>
          <p className="p-1 w-[40%] m-1">Panitia</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.panitiaP}</p>
            <p className="p-1">{data.panitia.toFixed(2)}</p>
          </div>
          <select
            name="panitiaN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.panitiaN === null ? "-" : data.panitiaN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">16.</p>
          <p className="p-1 w-[40%] m-1">Suporter Lawan</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.suporterLawanP}</p>
            <p className="p-1">{data.suporterLawan.toFixed(2)}</p>
          </div>
          <select
            name="suporterLawanN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={
              data.suporterLawanN === null ? "-" : data.suporterLawanN
            }
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">17.</p>
          <p className="p-1 w-[40%] m-1">7 M Action</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.actionP}</p>
            <p className="p-1">{data.action.toFixed(2)}</p>
          </div>
          <select
            name="actionN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.actionN === null ? "-" : data.actionN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="font-bold p-2 bg-slate-100">Keamanan</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">18.</p>
          <p className="p-1 w-[40%] m-1">Luar Arena</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.luarP}</p>
            <p className="p-1">{data.luar.toFixed(2)}</p>
          </div>
          <select
            name="luarN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.luarN === null ? "-" : data.luarN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">19.</p>
          <p className="p-1 w-[40%] m-1">Dalam Arena</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.dalamP}</p>
            <p className="p-1">{data.dalam.toFixed(2)}</p>
          </div>
          <select
            name="dalamN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.dalamN === null ? "-" : data.dalamN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="font-bold p-2 bg-slate-100">Konsistensi</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">20.</p>
          <p className="p-1 w-[40%] m-1">TA Performance</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.konsistensiP}</p>
            <p className="p-1">{data.konsistensi.toFixed(2)}</p>
          </div>
          <select
            name="konsistensiN"
            className="w-[20%] m-1 p-1 text-center"
            defaultValue={data.konsistensiN === null ? "-" : data.konsistensiN}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="-">-</option>
          </select>
        </div>
        <div className="font-bold p-2 bg-slate-100">Vote</div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">21.</p>
          <p className="p-1 w-[40%] m-1">Koordinator Vote</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.kVoteP}</p>
            <p className="p-1">{data.kVote.toFixed(2)}</p>
          </div>
          <input
            type="number"
            name="kVoteP"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            placeholder="K-Vote..."
            defaultValue={data.kVoteP}
          />
        </div>
        <div className="flex items-center">
          <p className="p-1 w-[10%] m-1">22.</p>
          <p className="p-1 w-[40%] m-1">Public Vote</p>
          <div className="flex w-[30%] justify-around m-1">
            <p className="p-1">{data.pVoteP}</p>
            <p className="p-1">{data.pVote.toFixed(2)}</p>
          </div>
          <input
            type="number"
            name="pVoteP"
            className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            placeholder="P-Vote..."
            defaultValue={data.pVoteP}
          />
        </div>
        <div className="text-center my-6">
          <p className="mb-2">Total Nilai :</p>
          <p className="text-2xl font-bold p-2 rounded-md bg-slate-100">
            {data.total.toFixed(2)}
          </p>
        </div>
      </div>
      <div className="">
        <p className="font-bold text-sm">Youtube Code Perform :</p>
        <input
          type="text"
          name="ytKode"
          className="py-2 px-4 rounded-sm border border-gray-400 w-full"
          placeholder="Youtube Code..."
          defaultValue={data.performYt || ""}
        />
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
