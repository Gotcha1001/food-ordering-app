"use client";
import { updateOrderStatus } from "@/server-actions/orders/updateOrderStatus";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaCheckCircle, FaClock } from "react-icons/fa";

const statusLabels: Record<string, string> = {
  pending: "Pending",
  preparing: "Preparing",
  "out-for-delivery": "Out for Delivery",
  delivered: "Delivered",
};

type OrderStatusProps = {
  orderNumber: string;
  currentStatus: string;
};

export default function OrderStatus({
  orderNumber,
  currentStatus,
}: OrderStatusProps) {
  const [status, setStatus] = useState(currentStatus);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdateStatus = async () => {
    setIsUpdating(true);

    const result = await updateOrderStatus(orderNumber, status);

    if (!result.success) {
      toast.error(result.error as string);
      setIsUpdating(false);
      return;
    }

    toast.success(result.message as string);
    setIsUpdating(false);
  };

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <h2 className="font-semibold text-text">Order Status</h2>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF1E8] text-primary">
            {currentStatus === "delivered" ? (
              <FaCheckCircle size={16} />
            ) : (
              <FaClock size={16} />
            )}
          </div>

          <div>
            <p className="text-sm font-medium text-text">
              {statusLabels[currentStatus]}
            </p>

            <p className="text-xs text-muted">Current order status</p>
          </div>
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          disabled={isUpdating}
          className="mt-5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
        >
          <option value="pending">Pending</option>
          <option value="preparing">Preparing</option>
          <option value="out-for-delivery">Out for Delivery</option>
          <option value="delivered">Delivered</option>
        </select>

        <button
          onClick={handleUpdateStatus}
          disabled={isUpdating}
          className="mt-3 w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
        >
          {isUpdating ? "Updating..." : "Update Status"}
        </button>
      </div>
    </div>
  );
}
