"use client";

import { useTransition } from "react";
import { Plate, WeeklyPlanEntry } from "@/types";
import { updateWeeklyPlan, clearWeeklyPlanSlot } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Ban } from "lucide-react";
import { toast } from "sonner";

const DAYS = [
  { id: 0, label: "Lunes" },
  { id: 1, label: "Martes" },
  { id: 2, label: "Miércoles" },
  { id: 3, label: "Jueves" },
  { id: 4, label: "Viernes" },
  { id: 5, label: "Sábado" },
  { id: 6, label: "Domingo" },
];

export function WeeklyCalendar({ plates, weeklyPlan }: { plates: Plate[]; weeklyPlan: WeeklyPlanEntry[] }) {
  const [isPending, startTransition] = useTransition();

  const handleUpdate = (dayOfWeek: number, mealType: "lunch" | "dinner", plateId: string) => {
    startTransition(async () => {
      // Si el id es "none", se borra ese slot
      if (plateId === "none") {
        await clearWeeklyPlanSlot(dayOfWeek, mealType);
        toast.info("Comida quitada del plan");
        return;
      }

      const id = parseInt(plateId, 10);
      try {
        await updateWeeklyPlan(dayOfWeek, mealType, id);
      } catch {
        toast.error("Ocurrió un error al actualizar");
      }
    });
  };

  const getSlot = (dayOfWeek: number, mealType: "lunch" | "dinner") => {
    return weeklyPlan.find((p) => p.dayOfWeek === dayOfWeek && p.mealType === mealType);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {DAYS.map((day) => {
        const lunchSlot = getSlot(day.id, "lunch");
        const dinnerSlot = getSlot(day.id, "dinner");

        return (
          <div key={day.id} className="flex flex-col gap-4 p-5 rounded-2xl bg-neutral-900 border border-white/5 shadow-xl">
            <h3 className="font-bold text-lg text-indigo-300 border-b border-indigo-900/50 pb-2">{day.label}</h3>

            <div className={`space-y-4 ${isPending ? "opacity-70 pointer-events-none" : "opacity-100"}`}>
              <div className="space-y-1.5 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Comida</span>
                <Select value={lunchSlot?.plateId.toString() || ""} onValueChange={(val) => handleUpdate(day.id, "lunch", val)}>
                  <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 h-12 truncate text-neutral-200 focus:ring-indigo-500">
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none" className="text-red-400 focus:text-red-300">
                      <div className="flex items-center">
                        <Ban className="w-4 h-4 mr-2" />
                        Vaciar
                      </div>
                    </SelectItem>
                    {plates.map((p) => (
                      <SelectItem key={p.id} value={p.id.toString()}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5 flex flex-col pt-2 border-t border-neutral-800">
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Cena</span>
                <Select value={dinnerSlot?.plateId.toString() || ""} onValueChange={(val) => handleUpdate(day.id, "dinner", val)}>
                  <SelectTrigger className="w-full bg-neutral-800 border-neutral-700 h-12 truncate text-neutral-200 focus:ring-indigo-500">
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none" className="text-red-400 focus:text-red-300">
                      <div className="flex items-center">
                        <Ban className="w-4 h-4 mr-2" />
                        Vaciar
                      </div>
                    </SelectItem>
                    {plates.map((p) => (
                      <SelectItem key={p.id} value={p.id.toString()}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
