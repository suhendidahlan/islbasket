"use client";
import { updateData } from "@/components/dashboard/matches/result/actions";
import { useFormState } from "react-dom";
import { SubmitButton } from "@/components/dashboard/matches/game/button";
import type { pertandingan } from "@prisma/client";

const EditForm = ({ data }: { data: pertandingan }) => {
  const [state, formAction] = useFormState(
    updateData.bind(null, data.id),
    null
  );
  return (
    <form action={formAction}>
      <div className="px-2 py-6">
        <div className="text-center font-bold text-xl my-2">Stats Update</div>
        <div className="flex border-b my-1 py-1">
          <div className="text-xs w-[40%] text-center font-bold">
            <input type="text" name="scoreA" defaultValue={data.scoreA} />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.scoreA}
              </p>
            </div>
          </div>
          <div className="w-[20%] flex justify-center mx-6">
            <div className="text-center text-xs">Score</div>
          </div>
          <div className="text-xs w-[40%] text-center font-bold">
            <input type="text" name="scoreB" defaultValue={data.scoreB} />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.scoreB}
              </p>
            </div>
          </div>
        </div>
        <div className="flex border-b my-1 py-1">
          <div className="text-xs w-[40%] text-center font-bold">
            <input
              type="number"
              name="ballPossA"
              defaultValue={data.ballPossA}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.ballPossA}
              </p>
            </div>
          </div>
          <div className="w-[20%] flex justify-center mx-6">
            <div className="text-center text-xs">Ball Poss</div>
          </div>
          <div className="text-xs w-[40%] text-center font-bold">
            <input
              type="number"
              name="ballPossB"
              defaultValue={data.ballPossB}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.ballPossB}
              </p>
            </div>
          </div>
        </div>
        <div className="flex border-b my-1 py-1">
          <div className="text-xs w-[40%] text-center font-bold">
            <input type="number" name="shootA" defaultValue={data.shootA} />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.shootA}
              </p>
            </div>
          </div>
          <div className="w-[20%] flex justify-center mx-6">
            <div className="text-center text-xs">Shoot</div>
          </div>
          <div className="text-xs w-[40%] text-center font-bold">
            <input type="number" name="shootB" defaultValue={data.shootB} />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.shootB}
              </p>
            </div>
          </div>
        </div>
        <div className="flex border-b my-1 py-1">
          <div className="text-xs w-[40%] text-center font-bold">
            <input
              type="number"
              name="shootOnGoalA"
              defaultValue={data.shootOnGoalA}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.shootOnGoalA}
              </p>
            </div>
          </div>
          <div className="w-[20%] flex justify-center mx-6">
            <div className="text-center text-xs">Shoot On Goal</div>
          </div>
          <div className="text-xs w-[40%] text-center font-bold">
            <input
              type="number"
              name="shootOnGoalB"
              defaultValue={data.shootOnGoalB}
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.shootOnGoalB}
              </p>
            </div>
          </div>
        </div>
        <div className="text-xs w-[40%] text-center font-bold">
          <p>Catatan :</p>
          <input type="text" name="catatan" defaultValue={data.catatan} />
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-red-500 mt-2">{state?.error?.catatan}</p>
          </div>
        </div>
      </div>
      <div className="mb-4 pt-4">
        <SubmitButton label="update" />
      </div>
    </form>
  );
};

export default EditForm;
