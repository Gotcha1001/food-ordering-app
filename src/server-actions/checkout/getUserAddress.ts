import { db } from "@/db/db";
import { getCurrentUser } from "../auth/getCurrentUser";
import { eq } from "drizzle-orm";
import { address } from "@/db/schema";

export async function getUserAddress() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return {
        success: false,
        address: null,
        email: null,
        error: "Unauthorized",
      };
    }

    const userAddress = await db.query.address.findFirst({
      where: eq(address.userId, currentUser.id),
    });

    return {
      success: true,
      address: userAddress ?? null,
      email: currentUser.email,
    };
  } catch (error) {
    console.error("Failed to fetch user Address:", error);

    return {
      success: false,
      address: null,
      email: null,
      error: "Failed to fetch address",
    };
  }
}
