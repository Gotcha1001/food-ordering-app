"use client";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import { getUserAddress } from "@/server-actions/checkout/getUserAddress";
import { placeOrder } from "@/server-actions/checkout/placeOrder";
import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

import {
  FaMapMarkedAlt,
  FaMinus,
  FaMoneyBillWave,
  FaPlus,
  FaTrash,
} from "react-icons/fa";

interface CheckoutPageComponentProps {
  address: Awaited<ReturnType<typeof getUserAddress>>["address"];
  email: Awaited<ReturnType<typeof getUserAddress>>["email"];
}

export default function CheckoutPageComponent({
  address,
  email,
}: CheckoutPageComponentProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const cartItems = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = getSubtotal();

  const deliveryFee = 0;
  const tax = subtotal * 0.02;
  const total = subtotal + deliveryFee + tax;

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);

      const result = await placeOrder(
        formData,
        cartItems.map((item) => ({
          id: item.id,
          quantity: item.quantity,
        })),
      );
      if (!result.success) {
        toast.error(result.error as string);
        return;
      }
      clearCart();

      toast.success("Order placed successfully!");
      router.push(`/orders`);
    } catch (error) {
      console.error("Failed to place order:", error);

      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FrontendLayout>
      <main className="min-h-screen pb-16">
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 grid grid-cols-1 gap-6 md:px-16 lg:grid-cols-[1fr_380px]"
        >
          {/* Main content */}
          <div className="space-y-6">
            {/* Delivery Address */}
            <section className="rounded-xl border border-border bg-white">
              <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                <div className="flex h-9 w-9 items-center justify-center text-primary rounded-lg bg[[#FFF1E8]]">
                  <FaMapMarkedAlt size={16} />
                </div>
                <div>
                  <h2 className="font-semibold text-text">
                    Delivery Information
                  </h2>
                  <p className="text-xs text-muted">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
                {/* First name */}
                <div>
                  <label
                    htmlFor="firstName"
                    className="text-sm font-medium text-text"
                  >
                    First Name
                  </label>
                  <input
                    name="firstName"
                    defaultValue={address?.firstName ?? ""}
                    id="firstName"
                    type="text"
                    placeholder="John"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="text-sm font-medium text-text"
                  >
                    Last Name
                  </label>
                  <input
                    name="lastName"
                    defaultValue={address?.lastName ?? ""}
                    id="lastName"
                    type="text"
                    placeholder="Doe"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-text"
                  >
                    Phone
                  </label>
                  <input
                    name="phone"
                    defaultValue={address?.phone ?? ""}
                    id="phone"
                    type="tel"
                    placeholder="+234 801 234 5674"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="street"
                    className="text-sm font-medium text-text"
                  >
                    Street Address
                  </label>
                  <input
                    name="street"
                    defaultValue={address?.street ?? ""}
                    id="street"
                    type="text"
                    placeholder="23 Green Avenue"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="city"
                    className="text-sm font-medium text-text"
                  >
                    City
                  </label>
                  <input
                    name="city"
                    defaultValue={address?.city ?? ""}
                    id="city"
                    type="text"
                    placeholder="Benin City"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="state"
                    className="text-sm font-medium text-text"
                  >
                    State
                  </label>
                  <input
                    name="state"
                    defaultValue={address?.state ?? ""}
                    id="state"
                    type="text"
                    placeholder="Western Cape"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="postalCode"
                    className="text-sm font-medium text-text"
                  >
                    Postal Code
                  </label>
                  <input
                    name="postalCode"
                    defaultValue={address?.postalCode ?? ""}
                    id="postalCode"
                    type="number"
                    placeholder="30001"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="country"
                    className="text-sm font-medium text-text"
                  >
                    Country
                  </label>
                  <input
                    name="country"
                    defaultValue={address?.country ?? ""}
                    id="country"
                    type="text"
                    placeholder="New York"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="notes"
                    className="text-sm font-medium text-text"
                  >
                    Delivery Notes
                    <span className="font-normal text-muted">(Optional)</span>
                  </label>
                  <textarea
                    name="notes"
                    id="notes"
                    rows={3}
                    placeholder="Add instructions for the delivery driver..."
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none placeholder:text-muted focus:border-primary"
                  />
                </div>
              </div>
            </section>
            {/* Order Items */}
            <section className="rounded-xl border border-border bg-white">
              <div className="border-b border-border px-5 py-4">
                <h2 className="font-semibold text-text">Your Order</h2>
                <p className="mt-1 text-xs text-muted">
                  {cartItems.length} items in your order
                </p>
              </div>
              <div className="divide-y divide-border">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 p-5">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-background">
                      <Image
                        src={item.image}
                        alt={item.name}
                        className="object-cover"
                        fill
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-medium text-text">
                        {item.name}
                      </h3>

                      <div className="mt-3 flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          type="button"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted transition hover:border-primary hover:text-primary"
                        >
                          <FaMinus size={10} />
                        </button>
                        <span className="w-5 text-center text-sm font-medium text-text">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          type="button"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted transition hover:border-primary hover:text-primary"
                        >
                          <FaPlus size={10} />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        type="button"
                        className="text-muted transition hover:text-error"
                        aria-label={`Remove ${item.name}`}
                      >
                        <FaTrash size={13} />
                      </button>
                      <p className="font-semibold text-text">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
          {/* Order Summary */}
          <div className="sticky top-6 rounded-xl border border-border bg-white">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-semibold text-text">Order Summary</h2>
            </div>
            <div className="space-y-4 p-5">
              <div className="flex justify-between text-sm text-muted">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted">
                <span>Tax (2%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-text">Total</span>
                  <span className="text-xl font-bold text-primary">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <div className="rounded-lg bg-background p-3">
                  <div className="flex items-start gap-2">
                    <FaMoneyBillWave
                      size={15}
                      className="mt-0.5 shrink-0 text-primary"
                    />
                    <p className="text-xs leading-relaxed text-muted">
                      Your Will Pay {""}
                      <span className="font-semibold text-text">
                        ${total.toFixed(2)}
                      </span>{" "}
                      in cash when your oder is delivered.
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-whit transition hover:bg-primary-hover"
                >
                  {isSubmitting ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>
    </FrontendLayout>
  );
}
