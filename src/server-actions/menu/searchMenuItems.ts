import { db } from "@/db/db";
import { menuItem } from "@/db/schema";
import { desc, ilike, or } from "drizzle-orm";

export async function getSearchMenuItems(search: string) {
  try {
    const searchTerm = search.trim();

    if (!searchTerm) {
      return {
        success: true,
        menuItems: [],
      };
    }

    const menuItems = await db.query.menuItem.findMany({
      where: or(
        ilike(menuItem.name, `%${searchTerm}`),
        ilike(menuItem.description, `%${searchTerm}`),
        ilike(menuItem.category, `%${searchTerm}`),
      ),

      with: {
        restaurant: {
          columns: {
            name: true,
            slug: true,
          },
        },
      },
      orderBy: desc(menuItem.createdAt),
    });
    const searchMenuItems = menuItems.map((menuItem) => ({
      id: menuItem.id,
      name: menuItem.name,
      description: menuItem.description,
      category: menuItem.category,
      price: Number(menuItem.price),
      image: menuItem.image,
      available: menuItem.available,
      topDish: menuItem.topDish,
      slug: menuItem.slug,
      restaurant: {
        name: menuItem.restaurant.name,
        slug: menuItem.restaurant.slug,
      },
    }));

    return {
      success: true,
      menuItems: searchMenuItems,
    };
  } catch (error) {
    console.error("GET_SEARCH_MENU_ITEMS_ERROR:", error);

    return {
      success: false,
      menuItems: [],
      message: "Failed to search menu items.",
    };
  }
}
