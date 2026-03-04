import { getPlates, getWeeklyPlan, getShoppingList } from "./actions";
import { Dashboard } from "@/components/dashboard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const plates = await getPlates();
  const weeklyPlan = await getWeeklyPlan();
  const shoppingList = await getShoppingList();

  return (
    <main className="mx-auto py-12 px-6 max-w-7xl min-h-screen">
      <div className="flex flex-col gap-12">
        <header className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-white/10 gs-reveal">
          <div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-2">Komo</h1>
            <p className="text-xl text-neutral-400 font-light">Planifica tus comidas, compra sin estrés.</p>
          </div>
        </header>
        <Dashboard initialPlates={plates} initialWeeklyPlan={weeklyPlan} initialShoppingList={shoppingList} />
      </div>
    </main>
  );
}
