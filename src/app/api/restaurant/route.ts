import { requireAdmin } from "@/components/auth/requireAdmin";
import { db } from "@/db/db";
import { restaurant } from "@/db/schema";
import { generateSlug } from "@/services/generateSlug";
import {
  CloudinaryUploadResult,
  uploadToCloudinary,
} from "@/services/uploadToCloudinary";
import { NextResponse } from "next/server";
import z from "zod";

const createRestaurantSchema = z.object({
  name: z.string().min(1, "Restaurant name is required"),
  description: z.string().min(1, "Description is required"),
  cuisine: z.string().min(1, "Cuisine is required"),
  deliveryFee: z.coerce.number().min(0, "Delivery fee cannot be negative"),
  deliveryTime: z.string().min(1, "Delivery time is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  street: z.string().min(1, "Street is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  country: z.string().min(1, "Country is required"),
  isOpen: z.coerce.boolean(),
});

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const formData = await request.formData();

    const image = formData.get("image");

    if (!(image instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          error: "Restaurant image is required",
        },
        {
          status: 400,
        },
      );
    }

    const data = createRestaurantSchema.parse({
      name: formData.get("name"),
      description: formData.get("description"),
      cuisine: formData.get("cuisine"),
      deliveryFee: formData.get("deliveryFee"),
      deliveryTime: formData.get("deliveryTime"),
      street: formData.get("street"),
      city: formData.get("city"),
      state: formData.get("state"),
      postalCode: formData.get("postalCode"),
      country: formData.get("country"),
      isOpen: formData.get("isOpen"),
    });

    // Upload the image to Cloudinary
    const imageData: CloudinaryUploadResult = await uploadToCloudinary(image);

    // Generate the restaurant slug

    const slug = generateSlug(data.name);

    // Save the restaurant to the database
    const [newRestaurant] = await db
      .insert(restaurant)
      .values({
        name: data.name,
        slug,
        description: data.description,
        cuisine: data.cuisine,
        image: imageData.secure_url,
        imagePublicId: imageData.public_id,
        deliveryFee: data.deliveryFee.toFixed(2),
        deliveryTime: data.deliveryTime,
        street: data.street,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country,
        isOpen: data.isOpen,
      })
      .returning();
    return NextResponse.json(
      {
        success: true,
        restaurant: newRestaurant,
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
    console.error("Create restaurant error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create restaurant",
      },
      { status: 500 },
    );
  }
}
