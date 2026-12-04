import type { Metadata } from "next";
import CartItems from "@/components/CartItems";

export const metadata: Metadata = {
  title: "Your Cart",
  description:
    "Review your selected items and proceed to checkout on Falcon Tech.",
  robots: {
    index: false,
    follow: false,
  },
};

const CartPage = () => {
  return (
    <section aria-labelledby="cart-heading">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <header className="text-center">
            <h1
              id="cart-heading"
              className="text-xl font-bold text-foreground sm:text-3xl"
            >
              Your Cart
            </h1>
          </header>

          <CartItems />
        </div>
      </div>
    </section>
  );
};

export default CartPage;
