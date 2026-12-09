"use server";
import { db } from "@/db/db";
import { restaurant } from "@/db/schema";
import { asc } from "drizzle-orm";

export async function getRestaurantOptions() {
  try {
    const restaurants = await db
      .select({
        id: restaurant.id,
        name: restaurant.name,
      })
      .from(restaurant)
      .orderBy(asc(restaurant.name));

    return {
      success: true,
      restaurants,
    };
  } catch (error) {
    console.error("Get restaurants error:", error);

    return {
      success: false,
      restaurants: [],
      error: "Failed to fetch restaurants",
    };
  }
}
