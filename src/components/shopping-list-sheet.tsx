"use client";

import { useTransition } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingListItem } from "@/types";
import { toggleShoppingItem, generateShoppingList } from "@/app/actions";
import { Checkbox } from "@/components/ui/checkbox";
import { ShoppingBag, ShoppingCart, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function ShoppingListSheet({ initialItems }: { initialItems: ShoppingListItem[] }) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = (id: number, current: boolean) => {
    startTransition(async () => {
      await toggleShoppingItem(id, !current);
    });
  };

  const handleGenerateList = async () => {
    try {
      await generateShoppingList();
      toast.success("Lista generada en base a tu semana", {
        position: "top-center",
      });
    } catch {
      toast.error("Error al generar lista");
    }
  };

  const pendingItems = initialItems.filter((item) => !item.isBought);
  const boughtItems = initialItems.filter((item) => item.isBought);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative pr-6">
          <ShoppingBag className="mr-2 h-4 w-4" />
          Ver Lista
          {pendingItems.length > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">{pendingItems.length}</span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col h-full w-[400px] sm:w-[500px]">
        <SheetHeader className="pb-4 border-b border-border">
          <SheetTitle className="flex items-center gap-2 text-2xl">
            <ShoppingCart className="text-indigo-400" />
            Lista de la Compra
          </SheetTitle>
          <SheetDescription>Marca los ingredientes que ya has comprado.</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6 space-y-6 pr-4">
          {initialItems.length === 0 ? (
            <div className="text-center py-10 opacity-60">
              <ShoppingBag className="h-10 w-10 mx-auto mb-3 text-neutral-500" />
              <p>Tu lista está vacía.</p>
              <p className="text-sm">Planifica tu semana y luego genera la lista.</p>
            </div>
          ) : (
            <>
              {pendingItems.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg text-white">Por comprar</h3>
                  <div className="space-y-2">
                    {pendingItems.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleToggle(item.id, item.isBought)}
                        className={`flex items-center space-x-3 p-3 rounded-lg border bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group ${isPending ? "opacity-50" : "opacity-100"} border-white/5`}
                      >
                        <Checkbox
                          id={`item-${item.id}`}
                          checked={item.isBought}
                          onCheckedChange={() => handleToggle(item.id, item.isBought)}
                          className="data-[state=checked]:bg-indigo-600 border-neutral-600 transition-all pointer-events-none"
                        />
                        <label htmlFor={`item-${item.id}`} className="text-sm font-medium leading-none flex-1 cursor-pointer group-hover:text-indigo-200 transition-colors pointer-events-none">
                          {item.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {boughtItems.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <h3 className="font-semibold text-lg text-neutral-400">Comprados</h3>
                  <div className="space-y-2 opacity-50">
                    {boughtItems.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center space-x-3 p-2 rounded-lg cursor-pointer ${isPending ? "opacity-50" : "opacity-100"}`}
                        onClick={() => handleToggle(item.id, item.isBought)}
                      >
                        <Checkbox id={`item-${item.id}`} checked={item.isBought} className="pointer-events-none" />
                        <label htmlFor={`item-${item.id}`} className="text-sm font-medium leading-none flex-1 line-through pointer-events-none cursor-pointer">
                          {item.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
