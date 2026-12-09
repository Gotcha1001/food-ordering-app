"use server";
import { db } from "@/db/db";
import { restaurant } from "@/db/schema";
import { deleteFromCloudinary } from "@/services/uploadToCloudinary";
import { eq } from "drizzle-orm";

export async function deleteRestaurant(id: string) {
  try {
    if (!id) {
      return {
        success: false,
        message: "Restaurant ID is required",
      };
    }

    const existingRestaurant = await db.query.restaurant.findFirst({
      where: eq(restaurant.id, id),
      columns: {
        imagePublicId: true,
        id: true,
      },
    });

    if (!existingRestaurant) {
      return {
        success: false,
        message: "Restaurant not found.",
      };
    }
    if (existingRestaurant.imagePublicId) {
      await deleteFromCloudinary(existingRestaurant.imagePublicId);
    }
    await db.delete(restaurant).where(eq(restaurant.id, id));

    return {
      success: true,
      message: "Restaurant deleted successfully.",
    };
  } catch (error) {
    console.error("Failed to delete restaurant:", error);

    return {
      success: false,
      message: "Failed to delete restaurant",
    };
  }
}
