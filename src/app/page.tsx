import { Suspense } from "react";
import LoginRedirectHandler from "@/components/auth/LoginRedirectHandler";
import Banner from "@/components/home/Banner";
import CategorySection from "@/components/home/CategorySection";
import TopDishes from "@/components/home/TopDishes";
import TopDishesCarousel from "@/components/home/TopDishesCarousel";
import FrontendLayout from "@/components/layouts/FrontendLayout";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <FrontendLayout>
      <div className="mt-8">
        <Banner />
        <CategorySection />
        <Suspense fallback={<TopDishesCarousel loading />}>
          <TopDishes />
        </Suspense>
        <LoginRedirectHandler />
      </div>
    </FrontendLayout>
  );
}
