import { ArrowRight } from "lucide-react";
import ProductList from "./ProductList";
import Link from "./link";
import { Pages } from "@/constants/enums";
import { getBestSellers } from "@/server/db/products";

const ProductSection = async () => {
  const bestSellers = await getBestSellers(8);

  return (
    <section aria-labelledby="new-products-heading" className="container py-10">
      <div className="flex items-center justify-between gap-4 mb-7 max-w-7xl mx-auto">
        <h2
          id="new-products-heading"
          className="capitalize text-2xl font-extrabold ps-2"
        >
          brand new
        </h2>
        <Link
          href={Pages.CATEGORIES}
          className="capitalize group text-base flex items-center gap-1 font-medium text-primary hover:underline"
        >
          view all collection{" "}
          <ArrowRight
            aria-hidden="true"
            className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
      <ProductList products={bestSellers} />
    </section>
  );
};

export default ProductSection;
