import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meals-grid";
import { getAllMeals } from "@/lib/meals";

export default async function MealsPage() {
  const meals = await getAllMeals();
  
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
        <MealsGrid meals={meals} />
      </main>
    </>
  );
}