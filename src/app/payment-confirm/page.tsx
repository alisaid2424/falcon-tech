import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Payment Confirmed",
  description:
    "Your payment has been confirmed and your order confirmation has been sent.",
  robots: {
    index: false,
    follow: false,
  },
};

interface PaymentConfirmProps {
  searchParams: Promise<{ orderId: string }>;
}

const PaymentConfirm = async ({ searchParams }: PaymentConfirmProps) => {
  const { orderId } = await searchParams;

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-114px)] ">
      <Image
        src="/verified.gif"
        alt="Payment successful checkmark"
        width={130}
        height={130}
        className="rounded-full"
      />
      <h1 className="text-[24px] mt-5">Payment Successful!</h1>
      <p className="text-[17px] text-center mt-6 text-muted-foreground">
        We sent an email with your order confirmation along with Digital Content
      </p>
      <Link
        href={`/order-details/${orderId}`}
        className="p-2 mt-6 text-primary-foreground rounded-md bg-primary hover:bg-primary/90 transition-all duration-300"
      >
        View Order Details
      </Link>
    </div>
  );
};

export default PaymentConfirm;
