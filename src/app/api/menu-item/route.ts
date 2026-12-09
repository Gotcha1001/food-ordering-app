import { db } from "@/db/db";
import { menuItem, restaurant } from "@/db/schema";
import { generateSlug } from "@/services/generateSlug";
import {
  CloudinaryUploadResult,
  uploadToCloudinary,
} from "@/services/uploadToCloudinary";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import z from "zod";

const createMenuItemSchema = z.object({
  restaurantId: z.string().min(1, "Restaurant is required"),
  name: z.string().min(1, "Menu item name is required"),
  description: z.string().min(1, "Description is required"),
  category: z.string().min(1, "Category is required"),
  price: z.coerce.number().min(0, "Price cannot be negative"),
  available: z.string().transform((value) => value === "true"),
  topDish: z.string().transform((value) => value === "true"),
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const image = formData.get("image");

    if (!(image instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          error: "Menu item image is required",
        },
        { status: 400 },
      );
    }

    const getString = (value: FormDataEntryValue | null) =>
      typeof value === "string" ? value : "";

    const data = createMenuItemSchema.parse({
      restaurantId: getString(formData.get("restaurantId")),
      name: getString(formData.get("name")),
      description: getString(formData.get("description")),
      category: getString(formData.get("category")),
      price: getString(formData.get("price")),
      available: getString(formData.get("available")) || "true",
      topDish: getString(formData.get("topDish")) || "false",
    });

    const existingRestaurant = await db.query.restaurant.findFirst({
      where: eq(restaurant.id, data.restaurantId),
      columns: {
        id: true,
      },
    });

    if (!existingRestaurant) {
      return NextResponse.json(
        {
          success: false,
          error: "Restaurant not found",
        },
        { status: 404 },
      );
    }

    const slug = generateSlug(data.name);

    const existingMenuItem = await db.query.menuItem.findFirst({
      where: eq(menuItem.slug, slug),
      columns: {
        id: true,
      },
    });

    if (existingMenuItem) {
      return NextResponse.json(
        {
          success: false,
          error: "A menu item with this name already exists",
        },
        { status: 409 },
      );
    }

    const imageData: CloudinaryUploadResult = await uploadToCloudinary(image);

    const [newMenuItem] = await db
      .insert(menuItem)
      .values({
        id: crypto.randomUUID(),
        restaurantId: data.restaurantId,
        name: data.name,
        slug,
        description: data.description,
        category: data.category,
        price: data.price.toFixed(2),
        image: imageData.secure_url,
        imagePublicId: imageData.public_id,
        available: data.available,
        topDish: data.topDish,
      })
      .returning();

    return NextResponse.json(
      {
        success: true,
        menuItem: newMenuItem,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: error.issues[0]?.message ?? "Invalid data",
        },
        { status: 400 },
      );
    }
    console.error("Create menu item error:", error);
  }
  return NextResponse.json(
    {
      success: false,
      error: "Failed to create menu item",
    },
    { status: 400 },
  );
}
