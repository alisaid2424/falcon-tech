import AdminTable from "@/components/AdminTable";
import prisma from "@/lib/db";
import { getOrders } from "@/server/db/orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orders",
  description:
    "View and manage customer orders in the Falcon Tech admin panel.",
  robots: {
    index: false,
    follow: false,
  },
};

interface OrdersPageProps {
  searchParams: Promise<{ pageNumber: string }>;
}

const OrdersPage = async ({ searchParams }: OrdersPageProps) => {
  const { pageNumber } = await searchParams;
  const [orders, count] = await Promise.all([
    getOrders(parseInt(pageNumber || "1")),
    prisma.order.count(),
  ]);

  const columns = [
    { key: "userName", name: "Username" },
    { key: "email", name: "Email" },
    { key: "amount", name: "Amount" },
    { key: "createdAt", name: "Created At" },
    { key: "updatedAt", name: "Updated At" },
  ];

  return (
    <section aria-labelledby="orders-heading">
      <h1 id="orders-heading" className="sr-only">
        Orders
      </h1>

      <AdminTable
        data={orders}
        columns={columns}
        pageNumber={String(pageNumber)}
        totalCount={count}
        type="orders"
      />
    </section>
  );
};

export default OrdersPage;
