import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <div className="min-h-screen bg-[#100D10] px-5 py-12 text-white sm:px-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-3xl font-extrabold">My Cart</h1>
        <p className="mb-10 text-sm text-gray-400">
          Review your selected meals before ordering.
        </p>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#191417] p-12 text-center">
            <h2 className="text-xl font-bold">Your Cart is Empty!</h2>
            <p className="mt-3 text-sm text-gray-400">
              Add some delicious food to your cart.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block rounded-lg bg-[#b52125] px-6 py-3 text-sm font-bold"
            >
              Explore Food
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-5">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#191417] p-5 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-full rounded-xl object-cover sm:w-36"
                  />

                  <div className="flex-1">
                    <h3 className="text-lg font-bold">{item.name}</h3>
                    <p className="mt-2 text-sm text-gray-400">
                      {item.price}
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="rounded bg-white/10 px-3 py-1"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="rounded bg-white/10 px-3 py-1"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 hover:bg-red-600 hover:text-white"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#191417] p-6">
              <div className="flex justify-between text-sm text-gray-300">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="mt-4 flex justify-between text-xl font-bold">
                <span>Total Price</span>
                <span className="text-red-400">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <button
                className="mt-7 w-full rounded-xl bg-[#b52125] py-4 font-bold hover:bg-red-600"
                onClick={() =>
                  alert("Checkout will be added in the next step!")
                }
              >
                Proceed to Order →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartPage;