import {
  boolean,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";
import { relations } from "drizzle-orm";
import { randomUUID } from "crypto";
import { m } from "framer-motion";

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "preparing",
  "out-for-delivery",
  "delivered",
]);

export const paymentStatusEnum = pgEnum("payment_status", ["pending", "paid"]);

export const restaurant = pgTable(
  "restaurant",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => randomUUID()),
    name: text("name").notNull(),
    slug: text("slug"),
    description: text("description"),
    cuisine: text("cuisine").notNull(),
    image: text("image").notNull(),
    imagePublicId: text("image_public_id").notNull(),

    deliveryFee: numeric("delivery_fee", {
      precision: 10,
      scale: 2,
    })
      .notNull()
      .default("0"),

    deliveryTime: text("delivery_time").notNull(),

    street: text("street").notNull(),
    city: text("city").notNull(),
    state: text("state").notNull(),
    postalCode: text("postal_code").notNull(),
    country: text("country").notNull(),

    isOpen: boolean("is_open").notNull().default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("restaurant_name_idx").on(table.name),
    index("restaurant_slug_idx").on(table.slug),
  ],
);
export const menuItem = pgTable(
  "menu_item",
  {
    id: text("id").primaryKey(),

    restaurantId: text("restaurant_id")
      .notNull()
      .references(() => restaurant.id, {
        onDelete: "cascade",
      }),
    name: text("name").notNull(),
    description: text("description").notNull(),
    category: text("category").notNull(),

    price: numeric("price", {
      precision: 10,
      scale: 2,
    }).notNull(),

    image: text("image").notNull(),
    imagePublicId: text("image_public_id").notNull(),

    slug: text("slug").notNull().unique(),

    available: boolean("available").notNull().default(true),
    topDish: boolean("top_dish").notNull().default(false),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("menu_item_restaurant_idx").on(table.restaurantId),
    index("menu_item_category_idk").on(table.category),
    index("menu_item_slug_idx").on(table.slug),
  ],
);

export const address = pgTable(
  "address",
  {
    id: text("id").primaryKey(),

    userId: text("user_id")
      .notNull()
      .unique()
      .references(() => user.id, {
        onDelete: "cascade",
      }),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),

    street: text("street").notNull(),
    city: text("city").notNull(),
    state: text("state").notNull(),
    postalCode: text("postal_code").notNull(),
    country: text("country").notNull(),

    phone: text("phone").notNull(),

    isDefault: boolean("is_default").notNull().default(false),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [index("address_user_idx").on(table.userId)],
);

export const order = pgTable(
  "order",
  {
    id: text("id").primaryKey(),

    orderNumber: text("order_number").notNull().unique(),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, {
        onDelete: "cascade",
      }),

    addressId: text("address_id").references(() => address.id, {
      onDelete: "set null",
    }),

    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    street: text("street").notNull(),
    city: text("city").notNull(),
    state: text("state").notNull(),
    postalCode: text("postal_code").notNull(),
    country: text("country").notNull(),
    phone: text("phone").notNull(),

    deliveryNotes: text("delivery_notes"),

    subtotal: numeric("subtotal", {
      precision: 10,
      scale: 2,
    }).notNull(),

    deliveryFee: numeric("delivery_fee", {
      precision: 10,
      scale: 2,
    }).notNull(),

    tax: numeric("tax", {
      precision: 10,
      scale: 2,
    }).notNull(),

    total: numeric("total", {
      precision: 10,
      scale: 2,
    }).notNull(),

    paymentMethod: text("payment_method").notNull().default("Cash on Delivery"),

    paymentStatus: paymentStatusEnum("payment_status")
      .notNull()
      .default("pending"),

    status: orderStatusEnum("status").notNull().default("pending"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("order_user_idx").on(table.userId),
    index("order_status_idx").on(table.status),
    index("order_created_at_idx").on(table.createdAt),
  ],
);

export const orderItem = pgTable(
  "order_item",
  {
    id: text("id").primaryKey(),

    orderId: text("order_id")
      .notNull()
      .references(() => order.id, {
        onDelete: "cascade",
      }),

    menuItemId: text("menu_item_id")
      .notNull()
      .references(() => menuItem.id, {
        onDelete: "restrict",
      }),

    price: numeric("price", {
      precision: 10,
      scale: 2,
    }).notNull(),

    quantity: integer("quantity").notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("order_item_order_idx").on(table.orderId),
    index("order_item_menu_item_idx").on(table.menuItemId),
  ],
);

export const review = pgTable(
  "review",
  {
    id: text("id").primaryKey(),

    userId: text("user_id")
      .notNull()
      .references(() => user.id, {
        onDelete: "cascade",
      }),

    restaurantId: text("restaurant_id")
      .notNull()
      .references(() => restaurant.id, {
        onDelete: "cascade",
      }),

    rating: integer("rating").notNull(),

    comment: text("comment"),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("review_user_idx").on(table.userId),
    index("review_restaurant_idx").on(table.restaurantId),
  ],
);

/* -----Relationships */

export const restaurantRelations = relations(restaurant, ({ many }) => ({
  menuItems: many(menuItem),
  reviews: many(review),
}));

export const menuItemRelations = relations(menuItem, ({ many, one }) => ({
  restaurant: one(restaurant, {
    fields: [menuItem.restaurantId],
    references: [restaurant.id],
  }),
  orderItems: many(orderItem),
}));

export const addressRelations = relations(address, ({ one, many }) => ({
  user: one(user, {
    fields: [address.userId],
    references: [user.id],
  }),
  order: many(order),
}));

export const orderRelations = relations(order, ({ one, many }) => ({
  user: one(user, {
    fields: [order.userId],
    references: [user.id],
  }),

  address: one(address, {
    fields: [order.addressId],
    references: [address.id],
  }),

  orderItems: many(orderItem),
}));

export const orderItemRelations = relations(orderItem, ({ one }) => ({
  order: one(order, {
    fields: [orderItem.orderId],
    references: [order.id],
  }),

  menuItem: one(menuItem, {
    fields: [orderItem.menuItemId],
    references: [menuItem.id],
  }),
}));

export const reviewRelations = relations(review, ({ one }) => ({
  user: one(user, {
    fields: [review.userId],
    references: [user.id],
  }),

  restaurant: one(restaurant, {
    fields: [review.restaurantId],
    references: [restaurant.id],
  }),
}));
