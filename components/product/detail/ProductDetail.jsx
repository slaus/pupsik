import Breadcrumbs from "@/components/breadcrumbs/Breadcrumbs";
import ProductGallery from "../gallery/ProductGallery";
import ProductTabs from "./ProductTabs";
import ProductSummary from "./ProductSummary";
import ProductsRelated from "../related/ProductsRelated";

export default function ProductDetail({ product, breadcrumbs }) {

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="grid md:grid-cols-2 gap-8 mt-10">
        <ProductGallery product={product} />
        <ProductSummary product={product} />
      </section>

      <ProductTabs product={product} />
      <ProductsRelated />
    </div>
  );
}
