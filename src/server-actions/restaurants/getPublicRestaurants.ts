import { db } from "@/db/db";
import { restaurant } from "@/db/schema";
import { asc } from "drizzle-orm";

export async function getPublicRestaurants() {
  try {
    const restaurants = await db.query.restaurant.findMany({
      columns: {
        id: true,
        name: true,
        image: true,
        cuisine: true,
        deliveryTime: true,
        deliveryFee: true,
        street: true,
        city: true,
        isOpen: true,
        slug: true,
      },

      with: {
        reviews: {
          columns: {
            rating: true,
          },
        },
      },
      orderBy: asc(restaurant.createdAt),
    });
    const formattedRestaurants = restaurants.map((restaurant) => {
      const ratings = restaurant.reviews.map((review) => review.rating);
      const averageRating =
        ratings.length > 0
          ? ratings.reduce((total, rating) => total + rating, 0) /
            ratings.length
          : 0;

      return {
        id: restaurant.id,
        name: restaurant.name,
        image: restaurant.image,
        cuisine: restaurant.cuisine,
        rating: Number(averageRating.toFixed(1)),
        deliveryTime: restaurant.deliveryTime,
        deliveryFee: Number(restaurant.deliveryFee),
        location: `${restaurant.street}, ${restaurant.city}`,
        isOpen: restaurant.isOpen,
        slug: restaurant.slug,
      };
    });

    return {
      success: true,
      restaurants: formattedRestaurants,
    };
  } catch (error) {
    console.error("Failed to fetch public restaurants:", error);

    return {
      success: false,
      restaurants: [],
      error: "Failed to fetch restaurants.",
    };
  }
}
