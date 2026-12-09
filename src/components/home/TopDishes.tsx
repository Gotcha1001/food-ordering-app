import { getTopDishes } from "@/server-actions/menu/getTopDishes";
import TopDishesCarousel from "./TopDishesCarousel";

export default async function TopDishes() {
  const result = await getTopDishes();

  if (!result.success || result.topDishes.length === 0) {
    return null;
  }

  const dishes = result.topDishes;

  return <TopDishesCarousel dishes={dishes} />;
}
