import type { Metadata } from "next";
import ProductList from "@/components/ProductList";
import LottieHandler from "@/lib/LottieHandler";
import { getProductsByCategory } from "@/server/db/products";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Browse programming books, software manuals, and digital products by category on Falcon Tech.",
};

const CategoriesPage = async () => {
  const categories = await getProductsByCategory();

  return (
    <section aria-labelledby="categories-page-heading">
      <h1 id="categories-page-heading" className="sr-only">
        Product Categories
      </h1>

      {categories.length ? (
        categories.map((category) => {
          const headingId = `category-${category.id}`;

          return (
            <section
              key={category.id}
              aria-labelledby={headingId}
              className="section-gap"
            >
              <div className="container text-center">
                <h2
                  id={headingId}
                  className="text-primary font-bold text-4xl capitalize italic mb-4"
                >
                  {category.name}
                </h2>
                {category.description && (
                  <p className="text-muted-foreground text-sm capitalize mb-14 max-w-md mx-auto leading-[1.6]">
                    {category.description}
                  </p>
                )}
                <ProductList products={category.products} />
              </div>
            </section>
          );
        })
      ) : (
        <div
          role="status"
          aria-live="polite"
          className="flex justify-center items-center text-center min-h-[calc(100vh-114px)]"
        >
          <LottieHandler type="empty" message="No categories found" />
        </div>
      )}
    </section>
  );
};

export default CategoriesPage;
