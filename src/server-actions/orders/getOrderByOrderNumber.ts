import { requireAdmin } from "@/components/auth/requireAdmin";
import { db } from "@/db/db";
import { order } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getOrderByOrderNumber(orderNumber: string) {
  try {
    await requireAdmin();

    const orderData = await db.query.order.findFirst({
      where: eq(order.orderNumber, orderNumber),

      with: {
        user: {
          columns: {
            name: true,
            email: true,
          },
        },
        orderItems: {
          columns: {
            id: true,
            price: true,
            quantity: true,
          },
          with: {
            menuItem: {
              columns: {
                image: true,
                category: true,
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
    });

    if (!orderData) {
      return {
        success: false,
        order: null,
        error: "Order not found.",
      };
    }

    const formattedOrder = {
      id: orderData.orderNumber,

      customer: {
        name: orderData.user.name,
        email: orderData.user.email,
        phone: orderData.phone,
      },

      address: {
        firstName: orderData.firstName,
        lastName: orderData.lastName,
        street: orderData.street,
        city: orderData.city,
        state: orderData.state,
        zipcode: orderData.postalCode,
        country: orderData.country,
      },

      item: orderData.orderItems.map((item) => ({
        id: item.id,
        name: item.menuItem.name,
        category: item.menuItem.category,
        image: item.menuItem.image,
        price: Number(item.price),
        quantity: item.quantity,
      })),

      paymentMethod: orderData.paymentMethod,

      paymentStatus: orderData.paymentStatus === "paid" ? "Paid" : "Pending",
      orderStatus: orderData.status,

      orderData: orderData.createdAt.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      subtotal: Number(orderData.subtotal),
      deliveryFee: Number(orderData.deliveryFee),
      tax: Number(orderData.tax),
      total: Number(orderData.total),
    };

    return {
      success: true,
      order: formattedOrder,
    };
  } catch (error) {
    console.error("Failed to fetch order:", error);

    return {
      success: false,
      order: null,
      error: "Failed to fetch order.",
    };
  }
}
