import { db } from "@/db/db";
import { menuItem } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getPublicMenuItem(slug: string) {
  try {
    const item = await db.query.menuItem.findFirst({
      where: eq(menuItem.slug, slug),

      columns: {
        id: true,
        name: true,
        slug: true,
        description: true,
        category: true,
        price: true,
        image: true,
        available: true,
        topDish: true,
      },
      with: {
        restaurant: {
          columns: {
            name: true,
            slug: true,
            deliveryTime: true,
            deliveryFee: true,
            street: true,
            city: true,
          },
        },
      },
    });

    if (!item) {
      return {
        success: false,
        menuItem: null,
        error: "Menu item not found",
      };
    }

    if (!item.available) {
      return {
        success: false,
        menuItem: null,
        error: "This menu item is currently unavailable.",
      };
    }

    return {
      success: true,
      menuItem: {
        id: item.id,
        name: item.name,
        slug: item.slug,
        description: item.description,
        category: item.category,
        price: Number(item.price),
        image: item.image,
        topDish: item.topDish,

        restaurant: {
          name: item.restaurant.name,
          slug: item.restaurant.slug,
          deliveryTime: item.restaurant.deliveryTime,
          deliveryFee: Number(item.restaurant.deliveryFee),
          location: `${item.restaurant.street}, ${item.restaurant.city}`,
        },
      },
    };
  } catch (error) {
    console.error("Failed to fetch public menu item:", error);
  }
  return {
    success: false,
    menuItem: null,
    error: "Failed to fetch menu item",
  };
}
