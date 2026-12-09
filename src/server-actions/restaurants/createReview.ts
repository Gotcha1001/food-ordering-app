"use server";
import z from "zod";
import { getCurrentUser } from "../auth/getCurrentUser";
import { db } from "@/db/db";
import { eq } from "drizzle-orm";
import { restaurant, review } from "@/db/schema";

const createReviewSchema = z.object({
  restaurantId: z.string().min(1, "Restaurant is required"),

  rating: z.coerce
    .number()
    .int()
    .min(1, "Rating must be at least 1")
    .max(5, "Rating cannot exceed 5"),

  comment: z
    .string()
    .trim()
    .max(1000, "Review cannot exceed 1000 characters")
    .optional(),
});

export async function createReview(
  restaurantId: string,
  rating: number,
  comment?: string,
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return {
        success: false,
        error: "You must be logged in to leave a review.",
      };
    }

    const data = createReviewSchema.parse({
      restaurantId,
      rating,
      comment,
    });

    const existingRestaurant = await db.query.restaurant.findFirst({
      where: eq(restaurant.id, restaurantId),
      columns: {
        id: true,
      },
    });

    if (!existingRestaurant) {
      return {
        success: false,
        error: "Restaurant not found.",
      };
    }

    const [newReview] = await db
      .insert(review)
      .values({
        id: crypto.randomUUID(),
        userId: currentUser.id,
        restaurantId: data.restaurantId,
        rating: data.rating,
        comment: data.comment || null,
      })
      .returning();

    return {
      success: true,
      review: newReview,
      message: "Review submitted successfully.",
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.issues[0]?.message ?? "Invalid review data.",
      };
    }
    console.error("Create review error:", error);

    return {
      success: false,
      message: "Failed to submit review.",
    };
  }
}
