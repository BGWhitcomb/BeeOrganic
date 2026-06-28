import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import VariantSelector from "@/components/VariantSelector";
import { getProductByHandle, getProducts } from "@/lib/shopify-data";

interface Props {
  params: Promise<{ handle: string }>;
}

export async function generateStaticParams() {
  const products = await getProducts(100);
  if (products.length === 0) return [{ handle: "__placeholder__" }];
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) return {};
  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      images: product.featuredImage
        ? [{ url: product.featuredImage.url, width: 800, height: 800 }]
        : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) notFound();

  const images = product.images.edges.map((e) => e.node);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 sm:py-14">
      <div className="grid sm:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <ProductGallery images={images} />

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-black">
              {product.title}
            </h1>
          </div>

          <VariantSelector product={product} />

          {product.descriptionHtml && (
            <div
              className="prose prose-sm text-charcoal max-w-none [&_a]:text-black [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          )}

          {/* Trust signals */}
          <ul className="space-y-2 pt-2 border-t border-linen text-sm text-charcoal">
            <li>✦ Hand-poured in small batches</li>
            <li>✦ Clean, organic ingredients</li>
            <li>✦ Secure checkout via Shopify</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
