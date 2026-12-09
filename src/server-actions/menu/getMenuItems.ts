import { db } from "@/db/db";
import { menuItem } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function getMenuItems() {
  try {
    const items = await db.query.menuItem.findMany({
      columns: {
        id: true,
        name: true,
        category: true,
        price: true,
        topDish: true,
        available: true,
        image: true,
      },
      with: {
        restaurant: {
          columns: {
            name: true,
          },
        },
      },
      orderBy: desc(menuItem.createdAt),
    });
    const formattedMenuItems = items.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      restaurant: item.restaurant.name,
      price: Number(item.price),
      available: item.available,
      image: item.image,
      topDish: item.topDish,
    }));

    return {
      success: true,
      menuItems: formattedMenuItems,
    };
  } catch (error) {
    console.error("Get menu items error:", error);

    return {
      success: false,
      menuItems: [],
      error: "Failed to fetch menu items",
    };
  }
}
