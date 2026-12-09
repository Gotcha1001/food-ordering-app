"use client";
import { deleteMenuItem } from "@/server-actions/menu/deleteMenuItem";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiTrash2 } from "react-icons/fi";

type DeleteMenuItemButtonProps = {
  id: string;
  name: string;
};

export default function DeleteMenuItemButton({
  id,
  name,
}: DeleteMenuItemButtonProps) {
  const router = useRouter();

  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"`,
    );
    if (!confirmed) return;

    setIsDeleting(true);

    try {
      const result = await deleteMenuItem(id);

      if (!result.success) {
        throw new Error(result.error || "Failed to delete menu item.");
      }

      toast.success("Menu item deleted successfully.");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      type="button"
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:border-error hover:text-error"
    >
      <FiTrash2 size={16} />
    </button>
  );
}
