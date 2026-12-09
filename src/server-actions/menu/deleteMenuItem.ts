"use server";
import { requireAdmin } from "@/components/auth/requireAdmin";
import { db } from "@/db/db";
import { menuItem } from "@/db/schema";
import { deleteFromCloudinary } from "@/services/uploadToCloudinary";
import { eq } from "drizzle-orm";

export async function deleteMenuItem(id: string) {
  await requireAdmin();

  try {
    const existingMenuItem = await db.query.menuItem.findFirst({
      where: eq(menuItem.id, id),
      columns: {
        id: true,
        imagePublicId: true,
      },
    });
    if (!existingMenuItem) {
      return {
        success: false,
        error: "Menu item not found",
      };
    }

    await deleteFromCloudinary(existingMenuItem.imagePublicId);

    await db.delete(menuItem).where(eq(menuItem.id, id));

    return {
      success: true,
      message: "Menu item deleted successfully",
    };
  } catch (error) {
    console.error("Delete menu item error:", error);

    return {
      success: false,
      error: "Failed to delete menu item",
    };
  }
}
