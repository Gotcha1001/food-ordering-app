"use server";
import { requireAdmin } from "@/components/auth/requireAdmin";
import { db } from "@/db/db";
import { order } from "@/db/schema";
import { eq } from "drizzle-orm";
import z from "zod";

const updateOrderStatusSchema = z.object({
  orderNumber: z.string().min(1, "Order number is required."),
  status: z.enum(["pending", "preparing", "out-for-delivery", "delivered"]),
});
export async function updateOrderStatus(orderNumber: string, status: string) {
  try {
    await requireAdmin();

    const validatedData = updateOrderStatusSchema.safeParse({
      orderNumber,
      status,
    });

    if (!validatedData.success) {
      return {
        success: false,
        error: "Invalid order status.",
      };
    }

    const existingOrder = await db.query.order.findFirst({
      where: eq(order.orderNumber, validatedData.data.orderNumber),
      columns: {
        id: true,
      },
    });
    if (!existingOrder) {
      return {
        success: false,
        error: "Order not found.",
      };
    }

    await db
      .update(order)
      .set({
        status: validatedData.data.status,
      })
      .where(eq(order.orderNumber, validatedData.data.orderNumber));
    return {
      success: true,
      message: "Order status updated successfully.",
    };
  } catch (error) {
    console.error("Failed to update order status:", error);

    return {
      success: false,
      error: "Failed to update order status.",
    };
  }
}
