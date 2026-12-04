import AdminTable from "@/components/AdminTable";
import prisma from "@/lib/db";
import { getProducts } from "@/server/db/products";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description: "Manage store products in the Falcon Tech admin panel.",
  robots: {
    index: false,
    follow: false,
  },
};

interface ProductsPageProps {
  searchParams: Promise<{ pageNumber: string }>;
}
const ProductsPage = async ({ searchParams }: ProductsPageProps) => {
  const { pageNumber } = await searchParams;
  const page = Number(pageNumber) || 1;
  const [products, count] = await Promise.all([
    getProducts(page),
    prisma.product.count(),
  ]);

  const columns = [
    { key: "name", name: "Name" },
    { key: "description", name: "Description" },
    { key: "image", name: "Image" },
    { key: "createdAt", name: "CreatedAt" },
    { key: "updatedAt", name: "UpdatedAt" },
  ];

  return (
    <section aria-labelledby="products-heading">
      <h1 id="products-heading" className="sr-only">
        Products
      </h1>

      <AdminTable
        data={products}
        columns={columns}
        pageNumber={pageNumber}
        totalCount={count}
        type="products"
      />
    </section>
  );
};

export default ProductsPage;
