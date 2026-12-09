import FrontendLayout from "@/components/layouts/FrontendLayout";
import { getUserOrders } from "@/server-actions/orders/getUserOrders";
import Link from "next/link";
import {
  FiBox,
  FiCheckCircle,
  FiClock,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const result = await getUserOrders();

  const orders = result.orders;

  if (orders.length === 0) {
    return (
      <FrontendLayout>
        <div className="flex min-h-[400px] flex-col items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl">
            <FiShoppingBag size={28} />
          </div>
          <h2 className="mt-5 text-xl font-semibold text-text">
            No orders yet
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted">
            you Haven&pos; placed any orders yet. Browse our restaurants and
            order something delicious today.
          </p>
          <Link
            href={"/restaurants"}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
          >
            <FiShoppingBag size={16} /> Start Shopping
          </Link>
        </div>
      </FrontendLayout>
    );
  }

  return (
    <FrontendLayout>
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-10">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">Your purchases</p>
          <h1 className="mt-1 text-2xl font-semibold text-text md:text-3xl">
            My Orders
          </h1>
          <p className="mt-2 text-sm text-muted">
            View your previous orders and check their status.
          </p>
        </div>
        {/* Orders */}
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="overflow-hidden rounded-xl border border-border bg-white"
            >
              {/* Order Header */}
              <div className="flex flex-col gap-3 border-b border-border bg-background px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FiBox size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text">
                      Order #{order.id}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {order.status === "delivered" && (
                    <FiCheckCircle className="text-success" size={15} />
                  )}
                  {order.status === "out-for-delivery" && (
                    <FiTruck className="text-primary" size={15} />
                  )}
                  {order.status === "preparing" && (
                    <FiClock className="text-accent" size={15} />
                  )}
                  <span
                    className={`text-sm font-medium ${order.status === "delivered" ? "text-success" : order.status === "out-for-delivery" ? "text-primary" : "text-accent"}`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
              {/* Order Content */}
              <div className="grid gap-6 p-5 md:grid-cols-[1.5fr_1fr_1fr]">
                {/* Items */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-text">
                    Items
                  </h3>
                  <div className="space-y-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background">
                          <FiBox size={14} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-text">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-muted">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-text">
                    Delivery Address
                  </h3>
                  <div className="text-sm leading-6 text-muted">
                    <p className="font-medium text-text">
                      {order.address.firstName} {order.address.lastName}
                    </p>
                    <p>{order.address.street}</p>
                    <p>
                      {order.address.city}, {order.address.state}{" "}
                      {order.address.zipcode}
                    </p>
                    <p>{order.address.country}</p>
                  </div>
                </div>
                {/* Order summary */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-text">
                    Order Summary
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Total</span>
                      <span className="font-semibold text-text">
                        ${order.amount.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Payment</span>
                      <span className="text-text">{order.paymentType}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted">Status</span>
                      <span
                        className={
                          order.isPaid
                            ? "font-medium text-success"
                            : "font-medium text-accent"
                        }
                      >
                        {order.isPaid ? "Paid" : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Footer */}
              <div className="border-t border-border px-5 py-4">
                <p className="text-sm text-muted">
                  {order.items.length}{" "}
                  {order.items.length === 1 ? "item" : "items"} in this order
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </FrontendLayout>
  );
}
