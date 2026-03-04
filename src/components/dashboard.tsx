"use client";

import { useState, useRef, useEffect } from "react";
import { Plate, WeeklyPlanEntry, ShoppingListItem } from "@/types";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { WeeklyCalendar } from "./weekly-calendar";
import { CreatePlateModal } from "./create-plate-modal";
import { ShoppingListSheet } from "./shopping-list-sheet";
import { Plus, ShoppingCart, CalendarDays } from "lucide-react";
import { generateShoppingList } from "@/app/actions";
import { toast } from "sonner";

export function Dashboard({ initialPlates, initialWeeklyPlan, initialShoppingList }: { initialPlates: Plate[]; initialWeeklyPlan: WeeklyPlanEntry[]; initialShoppingList: ShoppingListItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".gs-reveal-item", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleGenerateShoppingList = async () => {
    try {
      await generateShoppingList();
      toast.success("Lista de la compra generada con éxito");
    } catch {
      toast.error("Error al generar la lista");
    }
  };

  return (
    <div ref={containerRef} className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center gap-4 gs-reveal-item bg-neutral-900/40 p-6 rounded-2xl border border-white/5 backdrop-blur-md">
        <CreatePlateModal>
          <Button variant="secondary" className="rounded-full shadow-lg group">
            <Plus className="mr-2 h-4 w-4 transition-transform group-hover:rotate-90" />
            Añadir Plato
          </Button>
        </CreatePlateModal>

        <div className="flex-1" />

        <Button variant="default" onClick={handleGenerateShoppingList} className="rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-900/20">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Generar Lista Completa
        </Button>

        <ShoppingListSheet initialItems={initialShoppingList} />
      </div>

      <div className="gs-reveal-item">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-white">
          <CalendarDays className="h-6 w-6 text-indigo-400" />
          Tu Semana
        </h2>
        <WeeklyCalendar plates={initialPlates} weeklyPlan={initialWeeklyPlan} />
      </div>
    </div>
  );
}
