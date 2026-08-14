import SectionHeader from "../components/SectionHeader";
import ProductGrid from "../components/ProductGrid";
import { getProductsByCategory, CATEGORIES } from "../data/products";
import { useSeo } from "../hooks/useSeo";
import "./Shop.css";

export default function Shop() {
  useSeo({
    title: "Shop",
    description: "Shop I Panels and accessories from I Panel LLC, with local delivery in Portland, Oregon.",
  });

  const panels = getProductsByCategory(CATEGORIES.PANELS);
  const accessories = getProductsByCategory(CATEGORIES.ACCESSORIES);

  return (
    <>
      <section className="section shop-hero">
        <div className="container">
          <span className="eyebrow">I Panel LLC</span>
          <h1>Shop</h1>
          <p className="shop-hero__lede">
            Browse our current panels and accessories. Add items to your bag and check out online —
            delivery is available within our Portland, Oregon service area.
          </p>
        </div>
      </section>

      <section className="section" id="panels">
        <div className="container">
          <SectionHeader eyebrow="Panels" title="I Panels" />
          <ProductGrid products={panels} />
        </div>
      </section>

      <section className="section section--muted" id="accessories">
        <div className="container">
          <SectionHeader eyebrow="Accessories" title="Accessories" description="Everything you need for a clean, finished install." />
          <ProductGrid products={accessories} />
        </div>
      </section>
    </>
  );
}
