import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import Link from "next/link";
import { FiMinus, FiPlus, FiTrash2, FiX } from "react-icons/fi";

const cartItems = [
  {
    id: 1,
    name: "Creamy Alfredo Pasta",
    image: "/images/pasta.jpg",
    price: 12.99,
    quantity: 1,
    restaurant: "Fresh Bowl",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    image: "/images/pizza.jpg",
    price: 14.99,
    quantity: 1,
    restaurant: "Pasta Corner",
  },
  {
    id: 3,
    name: "Chicken Noodles",
    image: "/images/noodles.jpg",
    price: 11.99,
    quantity: 1,
    restaurant: "Golden Wok",
  },
];

interface CartSidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function CartSidebar({ open, onClose }: CartSidebarProps) {
  const cartItems = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotalItems = useCartStore((state) => state.getTotalItems);
  const getSubtotal = useCartStore((state) => state.getSubtotal);

  const totalItems = getTotalItems();
  const subtotal = getSubtotal();

  return (
    <>
      {/* Overlay */}
      {open && <div className="fixed inset-0 z-50 bg-black/40" />}

      {/* Sidebar */}
      <aside
        className={`fixed right-0 top-0 z-60 flex h-dvh w-full max-w-105 flex-col bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <div>
            <h2 className="text-lg font-semibold text-text">Your Cart</h2>
            <p className="mt-0.5 text-xs text-muted">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-background text-muted transition hover:bg-border hover:text-text"
          >
            <FiX size={19} />
          </button>
        </div>
        {/* CartItems */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {cartItems.length > 0 ? (
            <div className="space-y-5">
              {cartItems.map((item) => (
                <div
                  className="flex gap-3 border-b border-border pb-5"
                  key={item.id}
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-background">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  {/* Food Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="line-clamp-2 text-sm font-medium text-text">
                          {item.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        className="shrink-0 cursor-pointer text-muted transition hover:text-error"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center overflow-hidden rounded-md border border-border">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          type="button"
                          aria-label={`Descrease ${item.name} quantity`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-muted transition hover:bg-background hover:text-primary"
                        >
                          <FiMinus size={12} />
                        </button>
                        <span className="flex h-7 w-8 items-center justify-center border-x border-border text-xs font-medium text-text">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-muted transition hover:bg-background hover:text-primary"
                        >
                          <FiPlus size={12} />
                        </button>
                      </div>
                      {/* Price */}
                      <p className="text-sm font-semibold text-text">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center">
              <p className="font-medium text-text">Your cart is empty</p>
              <p className="mt-1 text-sm text-muted">
                Add some delicious food to get started
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border bg-white px-5 py-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-muted">Subtotal</span>
            <span className="text-lg font-semibold text-text">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <p className="mb-4 text-xs leading-5 text-muted">
            Delivery fees and taxes will be calculated at checkout.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-primary py-3 text-sm font-medium text-primary transition hover:bg-primary hover:text-white"
            >
              Continue Shopping
            </button>
            <Link
              href={"/checkout"}
              onClick={onClose}
              className="flex cursor-pointer items-center justify-center rounded-lg bg-primary py-3 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              Checkout
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
