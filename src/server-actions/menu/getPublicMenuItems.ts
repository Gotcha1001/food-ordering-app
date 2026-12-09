import { db } from "@/db/db";
import { menuItem } from "@/db/schema";
import { and, desc, eq } from "drizzle-orm";

export async function getPublicMenuItems(category?: string) {
  try {
    const menuItems = await db.query.menuItem.findMany({
      where: (menuItem) =>
        category
          ? and(eq(menuItem.available, true), eq(menuItem.category, category))
          : eq(menuItem.available, true),
      columns: {
        id: true,
        name: true,
        description: true,
        category: true,
        price: true,
        image: true,
        topDish: true,
        slug: true,
      },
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
    const formattedMenuItems = menuItems.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      category: item.category,
      price: Number(item.price),
      image: item.image,
      topDish: item.topDish,
      slug: item.slug,

      restaurant: {
        name: item.restaurant.name,
        slug: item.restaurant.slug,
      },
    }));

    return {
      success: true,
      menuItems: formattedMenuItems,
    };
  } catch (error) {
    console.error("Failed to fetch public menu items:", error);
    return {
      success: false,
      menuItems: [],
      error: "Failed to fetch menu items.",
    };
  }
}
