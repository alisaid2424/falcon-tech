import type { Metadata } from "next";
import BreadCrumb from "@/components/BreadCrumb";
import Image from "next/image";
import { BadgeCheck, AlertOctagon } from "lucide-react";
import ProductList from "@/components/ProductList";
import { notFound } from "next/navigation";
import { getProduct, getProductsByCategoryId } from "@/server/db/products";
import AddToCartButton from "@/components/AddToCartButton";
import { formatCurrency } from "@/lib/formatters";

type PageProps = {
  params: Promise<{
    productId: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { productId } = await params;
  const product = await getProduct(productId);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description =
    product.description?.trim().slice(0, 160) ||
    `Buy ${product.name} in ${product.category.name} on Falcon Tech.`;
  const canonicalUrl = `/product-details/${product.id}`;

  return {
    title: product.name,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${product.name} | Falcon Tech`,
      description,
      images: product.image ? [product.image] : undefined,
    },
  };
}

const ProductDetailsPage = async ({ params }: PageProps) => {
  const { productId } = await params;

  const product = await getProduct(productId);

  if (!product) {
    return notFound();
  }

  const productsByCategory = (
    await getProductsByCategoryId(product.categoryId)
  ).filter((p) => p.id !== product.id);

  const formattedPrice = formatCurrency(product.price);

  return (
    <div className="py-8 container max-w-7xl mx-auto">
      <BreadCrumb productName={product.name} />

      <article
        aria-labelledby="product-title"
        className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-28 xl:gap-32"
      >
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
          priority
          sizes="(max-width: 768px) 100vw, 400px"
          className="rounded-lg object-cover h-[300px] w-full"
        />

        <div className="product-info">
          <h1 id="product-title" className="text-2xl font-bold">
            {product.name}
          </h1>
          <p className="text-base text-muted-foreground mt-2 uppercase">
            <span className="sr-only">Category: </span>
            {product.category.name}
          </p>
          <p className="text-sm mt-3 leading-[1.8]">{product.description}</p>
          {product.category.description && (
            <p className="text-xs italic my-3 text-muted-foreground leading-[1.5]">
              {product.category.description}
            </p>
          )}
          <p className="text-muted-foreground flex items-center gap-2 text-xs font-medium">
            {product.instantDelivery ? (
              <BadgeCheck
                aria-hidden="true"
                size={24}
                className="text-green-600 shrink-0"
              />
            ) : (
              <AlertOctagon
                aria-hidden="true"
                size={24}
                className="text-red-600 shrink-0"
              />
            )}
            <span>
              {product.instantDelivery
                ? "Eligible For Instant Delivery"
                : "Not eligible for instant delivery"}
            </span>
          </p>
          <p
            aria-label={`Price: ${formattedPrice}`}
            className="text-[32px] text-foreground mt-3 font-semibold"
          >
            {formattedPrice}
          </p>

          <AddToCartButton product={product} />
        </div>
      </article>

      {productsByCategory.length > 0 && (
        <section aria-labelledby="similar-products-heading">
          <h2
            id="similar-products-heading"
            className="mt-24 mb-8 capitalize text-xl font-extrabold"
          >
            Similar Products
          </h2>

          <ProductList products={productsByCategory} />
        </section>
      )}
    </div>
  );
};

export default ProductDetailsPage;
