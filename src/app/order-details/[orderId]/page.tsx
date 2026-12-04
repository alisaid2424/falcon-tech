import type { Metadata } from "next";
import OrderItems from "@/components/OrderItems";
import { getOrder } from "@/server/db/orders";
import Link from "next/link";
import { notFound } from "next/navigation";

interface OrderDetailsPageProps {
  params: Promise<{ orderId: string }>;
}

export async function generateMetadata({
  params,
}: OrderDetailsPageProps): Promise<Metadata> {
  const { orderId } = await params;
  const order = await getOrder(orderId);

  if (!order) {
    return {
      title: "Order Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Order #${order.id}`,
    description: "View your Falcon Tech order details and purchased items.",
    robots: {
      index: false,
      follow: false,
    },
  };
}

const OrderDetailsPage = async ({ params }: OrderDetailsPageProps) => {
  const { orderId } = await params;
  const order = await getOrder(orderId);

  if (!order) notFound();

  return (
    <>
      <OrderItems order={order} />

      <Link
        href="/"
        className="py-2 px-4 my-7 mx-auto block w-fit text-sm font-medium text-primary-foreground rounded-md bg-primary hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Back to Home
      </Link>
    </>
  );
};

export default OrderDetailsPage;
