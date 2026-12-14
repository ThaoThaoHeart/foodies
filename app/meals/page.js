import { Suspense } from "react"; //Handles loading state for async components
import Link from "next/link";

import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meals-grid";
import { getAllMeals } from "@/lib/meals";

export const metadata = {
  title: 'All Meals',
  description: 'Brown the delicious meals to perfection',
};

async function Meals() {
  const meals = await getAllMeals();
  return <MealsGrid meals={meals} />;
}

export default function MealsPage() {
  
  return (
    <>
      <header className={classes.header}>
        <h1>
          Meals {' '}
          <span className={classes.highlight}>by you</span>
        </h1>
        <p>Discover our delicious meals!</p>
        <div className={classes.cta}>
          <Link href="/meals/share">
            Share Meals
          </Link>
        </div>
      </header>
      <main className={classes.main}>
        <Suspense fallback={<p className={classes.loading}>Loading meals...</p>}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}