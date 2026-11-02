
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { supabase } from "@/src/lib/supabase";
import { getProductPath } from "@/src/lib/product-seo";

export const revalidate = 3600;

type Props = {
  params: Promise<{ slug: string }>;
};

async function getProduct(slug: string) {
  const productId = Number(slug.split("-")[0]);

  if (!Number.isSafeInteger(productId) || productId <= 0) {
    return null;
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .eq("status", "active")
    .maybeSingle();

  if (error) {
    console.error("SEO product fetch error:", error);
    return null;
  }

  if (!data) return null;

  return data;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${product.name} | Buy Online at NXSportsGear`;

  const description = (
    product.description ||
    `Shop ${product.name} by ${product.brand || "NXSportsGear"} online. Explore product details and availability.`
  ).slice(0, 160);

  const canonical = getProductPath(product);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "NXSportsGear",
      type: "website",
      images: product.image
        ? [{ url: product.image, alt: product.name }]
        : [],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) notFound();

  // Use the canonical URL even if someone visits an outdated slug.
  const canonicalPath = getProductPath(product);
  const requestedPath = `/products/${slug}`;

  if (requestedPath !== canonicalPath) {
    const { permanentRedirect } = await import("next/navigation");
    permanentRedirect(canonicalPath);
  }

  const images: string[] = Array.isArray(product.images)
    ? product.images.filter(
        (image: unknown) =>
          typeof image === "string" && image.startsWith("https://")
      )
    : [];

  const productImages = [
    ...new Set(
      [product.image, ...images].filter(
        (image): image is string =>
          typeof image === "string" &&
          image.startsWith("https://")
      )
    ),
  ];

  const stockBySize = product.stock_by_size || {};

  const inStock = Object.values(stockBySize).some(
    (quantity) => Number(quantity) > 0
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || product.name,
    image: productImages,
    sku: String(product.id),
    ...(product.brand
      ? {
          brand: {
            "@type": "Brand",
            name: product.brand,
          },
        }
      : {}),
    offers: {
      "@type": "Offer",
      url: `https://www.nxsportsgear.com${canonicalPath}`,
      priceCurrency: "INR",
      price: Number(product.price).toFixed(2),
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <main className="container" style={{ padding: "50px 20px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <nav aria-label="Breadcrumb" style={{ marginBottom: 25 }}>
        <a href="/">Home</a>
        {" / "}
        <a href="/#products-section">Products</a>
        {" / "}
        <span>{product.name}</span>
      </nav>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 35,
          alignItems: "start",
        }}
      >
        <div>
          {productImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`${product.name} product view ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
              style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                marginBottom: 15,
              }}
            />
          ))}
        </div>

        <section>
          <p>{product.brand}</p>

          <h1>{product.name}</h1>

          <div className="product-pricing">
            <span className="price-now">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>

            {Number(product.original_price) > Number(product.price) && (
              <span className="price-was">
                ₹{Number(product.original_price).toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <p style={{ marginTop: 20 }}>
            {product.description}
          </p>

          <h2 style={{ marginTop: 25 }}>Available Sizes</h2>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {(Array.isArray(product.sizes) ? product.sizes : []).map(
              (size: string) => {
                const available =
                  Number(stockBySize[String(size)] || 0) > 0;

                return (
                  <span
                    key={size}
                    style={{
                      padding: "8px 14px",
                      border: "1px solid var(--c-border)",
                      opacity: available ? 1 : 0.4,
                    }}
                  >
                    {size} {available ? "" : "(Out of stock)"}
                  </span>
                );
              }
            )}
          </div>

          <p style={{ marginTop: 20 }}>
            {inStock ? "In Stock" : "Currently unavailable"}
          </p>

          <p style={{ marginTop: 20 }}>
            Explore NXSportsGear for sports equipment and accessories.
          </p>
        </section>
      </div>
    </main>
  );
}
