import { requireAdmin } from "@/components/auth/requireAdmin";
import { db } from "@/db/db";
import { order } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function getAllOrders() {
  try {
    await requireAdmin();

    const orders = await db.query.order.findMany({
      with: {
        user: {
          columns: {
            name: true,
            email: true,
          },
        },
        orderItems: {
          with: {
            menuItem: {
              columns: {
                name: true,
              },
              with: {
                restaurant: {
                  columns: {
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: desc(order.createdAt),
    });

    const formattedOrders = orders.map((order) => {
      const restaurant = order.orderItems[0]?.menuItem.restaurant;

      return {
        id: order.orderNumber,
        customer: order.user.name,
        email: order.user.email,
        restaurant: restaurant?.name ?? "Unknown",

        items: order.orderItems.reduce(
          (total, item) => total + item.quantity,
          0,
        ),
        amount: Number(order.total),

        paymentMethod: order.paymentMethod,

        status: order.status,

        orderDate: order.createdAt.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      };
    });

    return {
      success: true,
      orders: formattedOrders,
    };
  } catch (error) {
    console.error("Failed to fetch all orders:", error);

    return {
      success: false,
      orders: [],
      error: "Failed to fetch orders.",
    };
  }
}
