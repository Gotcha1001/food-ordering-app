"use server";
import z from "zod";
import { getCurrentUser } from "../auth/getCurrentUser";
import { db } from "@/db/db";
import { and, eq, inArray } from "drizzle-orm";
import { address, menuItem, order, orderItem, restaurant } from "@/db/schema";
import { generateOrderNumber } from "@/services/generateOrderNumber";

const checkoutSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required."),
  lastName: z.string().trim().min(1, "Last name is required."),
  phone: z.string().trim().min(1, "Phone number is required."),
  street: z.string().trim().min(1, "Street address is required."),
  city: z.string().trim().min(1, "City is required"),
  state: z.string().trim().min(1, "State is required."),
  postalCode: z.string().trim().min(1, "Postal code is required."),
  country: z.string().trim().min(1, "Country is required."),
  notes: z.string().trim().optional(),
});

const cartItemSchema = z.object({
  id: z.string().min(1),
  quantity: z.number().int().positive(),
});

const cartSchema = z.array(cartItemSchema).min(1, "Your cart is empty.");

type CartItemInput = z.infer<typeof cartItemSchema>;

export async function placeOrder(
  formData: FormData,
  cartItems: CartItemInput[],
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return {
        success: false,
        error: "You must be logged in to place an order.",
      };
    }

    const checkoutResult = checkoutSchema.safeParse({
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      phone: formData.get("phone"),
      street: formData.get("street"),
      city: formData.get("city"),
      state: formData.get("state"),
      postalCode: formData.get("postalCode"),
      country: formData.get("country"),
      notes: formData.get("notes") || undefined,
    });
    if (!checkoutResult.success) {
      return {
        success: false,
        error: checkoutResult.error.issues[0].message,
      };
    }

    const {
      firstName,
      lastName,
      phone,
      street,
      city,
      state,
      postalCode,
      country,
      notes,
    } = checkoutResult.data;

    const cartResult = cartSchema.safeParse(cartItems);

    if (!cartResult.success) {
      return {
        success: false,
        error: cartResult.error.issues[0].message,
      };
    }

    const validCartItems = cartResult.data;

    const menuItemIds = validCartItems.map((item) => item.id);

    const menuItems = await db.query.menuItem.findMany({
      where: and(
        inArray(menuItem.id, menuItemIds),
        eq(menuItem.available, true),
      ),
      columns: {
        id: true,
        restaurantId: true,
        price: true,
      },
    });
    if (menuItems.length !== validCartItems.length) {
      return {
        success: false,
        error: "Some items in your cart are no longer available.",
      };
    }

    const restaurantIds = [
      ...new Set(menuItems.map((item) => item.restaurantId)),
    ];

    if (restaurantIds.length !== 1) {
      return {
        success: false,
        error: "You can only order from one restaurant at a time.",
      };
    }

    const restaurantId = restaurantIds[0];

    const restaurantData = await db.query.restaurant.findFirst({
      where: eq(restaurant.id, restaurantId),
      columns: {
        deliveryFee: true,
      },
    });
    if (!restaurantData) {
      return {
        success: false,
        error: "Restaurant not found.",
      };
    }

    const deliveryFee = Number(restaurantData.deliveryFee);

    let subTotal = 0;

    const itemsToCreate = validCartItems.map((cartItem) => {
      const menuItemData = menuItems.find((item) => item.id === cartItem.id);

      if (!menuItemData) {
        throw new Error("Menu item not found.");
      }
      const price = Number(menuItemData.price);

      subTotal += price * cartItem.quantity;

      return {
        menuItemId: menuItemData.id,
        price: price.toFixed(2),
        quantity: cartItem.quantity,
      };
    });

    const tax = Number((subTotal * 0.02).toFixed(2));
    const total = Number((subTotal + deliveryFee + tax).toFixed(2));

    const newOrder = await db.transaction(async (tx) => {
      const existingAddress = await tx.query.address.findFirst({
        where: eq(address.userId, currentUser.id),
        columns: {
          id: true,
        },
      });

      let addressId: string;

      if (existingAddress) {
        await tx
          .update(address)
          .set({
            firstName,
            lastName,
            street,
            city,
            state,
            postalCode,
            country,
            phone,
          })
          .where(eq(address.id, existingAddress.id));
        addressId = existingAddress.id;
      } else {
        addressId = crypto.randomUUID();

        await tx.insert(address).values({
          id: addressId,
          userId: currentUser.id,
          firstName,
          lastName,
          street,
          city,
          state,
          postalCode,
          country,
          phone,
        });
      }
      // Create Order
      const orderNumber = generateOrderNumber();

      const [createdOrder] = await tx
        .insert(order)
        .values({
          id: crypto.randomUUID(),
          orderNumber,
          userId: currentUser.id,
          addressId,

          // Delivery Address
          firstName,
          lastName,
          street,
          city,
          state,
          postalCode,
          country,
          phone,

          deliveryNotes: notes || null,

          subtotal: subTotal.toFixed(2),
          deliveryFee: deliveryFee.toFixed(2),
          tax: tax.toFixed(2),
          total: total.toFixed(2),

          paymentMethod: "Cash on Delivery",
          paymentStatus: "pending",
          status: "pending",
        })
        .returning({
          id: order.id,
          orderNumber: order.orderNumber,
        });

      // Create Order Items
      await tx.insert(orderItem).values(
        itemsToCreate.map((item) => ({
          id: crypto.randomUUID(),
          orderId: createdOrder.id,
          menuItemId: item.menuItemId,
          price: item.price,
          quantity: item.quantity,
        })),
      );

      return createdOrder;
    });

    return {
      success: true,
      orderId: newOrder.id,
      orderNumber: newOrder.orderNumber,
    };
  } catch (error) {
    console.error("Failed to place order:", error);

    return {
      success: false,
      error: "Failed to place order. Please try again.",
    };
  }
}
