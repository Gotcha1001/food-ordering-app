import OrderStatus from "@/components/order/OrderStatus";
import { getOrderByOrderNumber } from "@/server-actions/orders/getOrderByOrderNumber";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaMapMarkerAlt } from "react-icons/fa";

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  preparing: "bg-blue-100 text-blue-700",
  "out-for-delivery": "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  preparing: "Preparing",
  "out-for-delivery": "Out for Delivery",
  delivered: "Delivered",
};

type OrderPageProps = {
  params: Promise<{
    orderId: string;
  }>;
};

export default async function OrderPage({ params }: OrderPageProps) {
  const { orderId } = await params;

  const result = await getOrderByOrderNumber(orderId);

  if (!result.success || !result.order) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <Link
          href={"/admin/orders"}
          className="inline-flex items-center gap-2 text-sm text-muted"
        >
          <FaArrowLeft size={13} />
          Back to Orders
        </Link>
        <div className="mt-6 rounded-xl border border-border bg-card p-5">
          <h1 className="text-lg font-semibold text-text">Order not found</h1>
          <p className="mt-1 text-sm text-muted">
            {result.error ?? "The requested order could not be found."}
          </p>
        </div>
      </div>
    );
  }

  const order = result.order;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/admin/orders"
          className="mb-4 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
        >
          <FaArrowLeft size={13} />
          Back to Orders
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-text">
              Order {order.id}
            </h1>

            <p className="mt-1 text-sm text-muted">
              Placed on {order.orderData}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-sm font-medium ${
              statusStyles[order.orderStatus]
            }`}
          >
            {statusLabels[order.orderStatus]}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        {/* Main Content */}
        <div className="space-y-6">
          {/* Order Items */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold text-text">Order Items</h2>
            </div>

            <div className="divide-y divide-border">
              {order.item.map((item) => (
                <div key={item.id} className="flex gap-4 p-5">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-background">
                    <Image
                      width={80}
                      height={80}
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <p className="truncate font-medium text-text">
                      {item.name}
                    </p>

                    <p className="mt-1 text-sm text-muted">{item.category}</p>

                    <p className="mt-1 text-sm text-muted">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <div className="flex flex-col items-end justify-center">
                    <p className="font-medium text-text">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Information */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold text-text">Customer Information</h2>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase text-muted">Name</p>

                <p className="mt-1 text-sm font-medium text-text">
                  {order.customer.name}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-muted">
                  Email
                </p>

                <p className="mt-1 break-all text-sm font-medium text-text">
                  {order.customer.email}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-muted">
                  Phone
                </p>

                <p className="mt-1 text-sm font-medium text-text">
                  {order.customer.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <FaMapMarkerAlt className="text-primary" />

              <h2 className="font-semibold text-text">Delivery Address</h2>
            </div>

            <div className="p-5 text-sm text-muted">
              <p className="font-medium text-text">
                {order.address.firstName} {order.address.lastName}
              </p>

              <p className="mt-1">{order.address.street}</p>

              <p>
                {order.address.city}, {order.address.state}{" "}
                {order.address.zipcode}
              </p>

              <p>{order.address.country}</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold text-text">Order Summary</h2>
            </div>

            <div className="space-y-3 p-5 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-muted">
                <span>Delivery Fee</span>

                <span>${order.deliveryFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-muted">
                <span>Tax (2%)</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>

              <div className="my-4 border-t border-border" />

              <div className="flex justify-between text-base font-semibold text-text">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold text-text">Payment Information</h2>
            </div>

            <div className="space-y-4 p-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Payment Method</span>

                <span className="text-right font-medium text-text">
                  {order.paymentMethod}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Payment Status</span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    order.paymentStatus === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.paymentStatus}
                </span>
              </div>

              <div className="rounded-lg bg-yellow-50 p-3 text-xs leading-relaxed text-yellow-700">
                Customer will pay the total amount in cash when the order is
                delivered.
              </div>
            </div>
          </div>

          {/* Order Status */}
          <OrderStatus
            orderNumber={order.id}
            currentStatus={order.orderStatus}
          />
        </div>
      </div>
    </div>
  );
}
