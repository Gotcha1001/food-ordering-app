import { db } from "@/db/db";
import { restaurant, review } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function getPublicRestaurant(slug: string) {
  try {
    const restaurantData = await db.query.restaurant.findFirst({
      where: eq(restaurant.slug, slug),
      with: {
        reviews: {
          columns: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
          },
          with: {
            user: {
              columns: {
                name: true,
              },
            },
          },
          orderBy: desc(review.createdAt),
        },
        menuItems: {
          columns: {
            id: true,
            name: true,
            description: true,
            category: true,
            price: true,
            image: true,
            available: true,
            topDish: true,
            slug: true,
          },
        },
      },
    });

    if (!restaurantData) {
      return {
        success: false,
        restaurant: null,
        error: "Restaurant not found.",
      };
    }

    const ratings = restaurantData.reviews.map((review) => review.rating);

    const averageRating =
      ratings.length > 0
        ? ratings.reduce((total, rating) => total + rating, 0) / ratings.length
        : 0;

    const formattedRestaurant = {
      id: restaurantData.id,
      name: restaurantData.name,
      slug: restaurantData.slug,
      description: restaurantData.description,
      cuisine: restaurantData.cuisine,
      image: restaurantData.image,
      deliveryFee: Number(restaurantData.deliveryFee),
      deliveryTime: restaurantData.deliveryTime,
      location: `${restaurantData.street}, ${restaurantData.city}`,
      isOpen: restaurantData.isOpen,

      rating: Number(averageRating.toFixed(1)),
      reviews: restaurantData.reviews,

      menuItems: restaurantData.menuItems.map((menuItem) => ({
        id: menuItem.id,
        name: menuItem.name,
        description: menuItem.description,
        category: menuItem.category,
        price: Number(menuItem.price),
        image: menuItem.image,
        available: menuItem.available,
        topDish: menuItem.topDish,
        slug: menuItem.slug,
      })),
    };
    return {
      success: true,
      restaurant: formattedRestaurant,
    };
  } catch (error) {
    console.error("Failed to fetch restaurant:", error);

    return {
      success: false,
      restaurant: null,
      error: "Failed to fetch restaurant.",
    };
  }
}
