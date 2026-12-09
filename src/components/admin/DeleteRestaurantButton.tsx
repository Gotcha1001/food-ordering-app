"use client";
import { deleteRestaurant } from "@/server-actions/restaurants/deleteRestaurant";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiTrash2 } from "react-icons/fi";

type DeleteRestaurantButtonProps = {
  restaurantId: string;
  restaurantName: string;
};

export default function DeleteRestaurantButton({
  restaurantId,
  restaurantName,
}: DeleteRestaurantButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${restaurantName}"?`,
    );

    if (!confirmed) return;

    setIsDeleting(true);
    try {
      const result = await deleteRestaurant(restaurantId);

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <button
      disabled={isDeleting}
      onClick={handleDelete}
      type="button"
      className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-red-50 hover:text-error"
    >
      <FiTrash2 size={14} />
    </button>
  );
}
