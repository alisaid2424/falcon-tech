import AdminTable from "@/components/AdminTable";
import prisma from "@/lib/db";
import { getCategoriesByPagenation } from "@/server/db/categories";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categories",
  description: "Manage product categories in the Falcon Tech admin panel.",
  robots: {
    index: false,
    follow: false,
  },
};

type CategoriesPageProps = {
  searchParams: Promise<{
    pageNumber: string;
  }>;
};

const CategoriesPage = async ({ searchParams }: CategoriesPageProps) => {
  const { pageNumber } = await searchParams;
  const [categories, count] = await Promise.all([
    getCategoriesByPagenation(parseInt(pageNumber || "1")),
    prisma.category.count(),
  ]);

  const columns = [
    { key: "name", name: "Name" },
    { key: "description", name: "Description" },
    { key: "image", name: "Image" },
    { key: "createdAt", name: "CreatedAt" },
    { key: "updatedAt", name: "UpdatedAt" },
  ];

  return (
    <section aria-labelledby="admin-categories-heading">
      <h1 id="admin-categories-heading" className="sr-only">
        Categories
      </h1>

      <AdminTable
        data={categories}
        columns={columns}
        pageNumber={pageNumber}
        totalCount={count}
        type="categories"
      />
    </section>
  );
};

export default CategoriesPage;
