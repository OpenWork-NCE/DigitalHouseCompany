import { CallCard } from "@/components/page/call-card";
import {
  ProductActions,
  type ProductActionLabels,
} from "@/components/product/product-actions";
import type { Product } from "@/content/types";
import { overlays } from "@/lib/brand/assets";

/** Closing card of a product page, over the product glow at low opacity. */
export function ProductCta({
  product,
  title,
  text,
  labels,
}: {
  product: Product;
  title: string;
  text: string;
  labels: ProductActionLabels;
}) {
  return (
    <CallCard
      id="product-cta-title"
      title={title}
      text={text}
      overlay={overlays.glowProduitOnDark}
      overlayClassName="opacity-30"
    >
      <ProductActions product={product} labels={labels} secondary={false} />
    </CallCard>
  );
}
