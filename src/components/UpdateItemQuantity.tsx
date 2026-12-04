"use client";

import { useAppDispatch } from "@/store/hook";
import { updateCartItem } from "@/store/cart/cartSlice";

type Props = {
  cartId: string;
  currentQuantity: number;
  stock: number;
};

const UpdateItemQuantity = ({ cartId, currentQuantity, stock }: Props) => {
  const dispatch = useAppDispatch();

  const handleIncrease = () => {
    if (currentQuantity < stock) {
      dispatch(updateCartItem({ cartId, quantity: currentQuantity + 1 }));
    }
  };

  const handleDecrease = () => {
    dispatch(updateCartItem({ cartId, quantity: currentQuantity - 1 }));
  };

  return (
    <div className="flex items-center justify-center gap-3 md:gap-5">
      <button
        type="button"
        className="btnDecrease"
        onClick={handleDecrease}
        disabled={currentQuantity <= 0}
        aria-label="Decrease quantity"
      >
        <span aria-hidden="true">-</span>
      </button>
      <span aria-live="polite" className="text-sm font-medium">
        {currentQuantity}
      </span>
      <button
        type="button"
        className="btnIncrease"
        onClick={handleIncrease}
        disabled={currentQuantity >= stock}
        aria-label="Increase quantity"
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
};

export default UpdateItemQuantity;
