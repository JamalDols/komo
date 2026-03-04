"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { createPlate } from "@/app/actions";
import { toast } from "sonner";

export function CreatePlateModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [currentIngredient, setCurrentIngredient] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddIngredient = () => {
    if (!currentIngredient.trim()) return;
    setIngredients([...ingredients, currentIngredient.trim()]);
    setCurrentIngredient("");
  };

  const handleRemove = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await createPlate(name, ingredients);
      toast.success("Plato añadido con éxito");
      setOpen(false);
      setName("");
      setIngredients([]);
      setCurrentIngredient("");
    } catch {
      toast.error("Ocurrió un error al guardar el plato");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Nuevo Plato</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-3">
            <Label htmlFor="name">Nombre del plato</Label>
            <Input id="name" placeholder="Ej. Lentejas estofadas" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="space-y-3">
            <Label htmlFor="ingredient">Ingrediente</Label>
            <div className="flex gap-2">
              <Input
                id="ingredient"
                placeholder="Ej. Lentejas"
                value={currentIngredient}
                onChange={(e) => setCurrentIngredient(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddIngredient())}
              />
              <Button type="button" onClick={handleAddIngredient} variant="secondary">
                Añadir
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {ingredients.map((ing, i) => (
                <div key={i} className="flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-xs">
                  <span>{ing}</span>
                  <button type="button" onClick={() => handleRemove(i)} className="text-neutral-400 hover:text-red-400 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Guardando..." : "Guardar Plato"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
