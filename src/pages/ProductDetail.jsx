import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import PlaceholderPanel from "../components/PlaceholderPanel";
import QuantitySelector from "../components/QuantitySelector";
import Button from "../components/Button";
import { getProductById } from "../data/products";
import { useBag } from "../hooks/BagContext";
import { formatCurrency } from "../utils/validators";
import { useSeo } from "../hooks/useSeo";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { productId } = useParams();
  const product = getProductById(productId);
  const { addItem } = useBag();
  const [quantity, setQuantity] = useState(1);

  useSeo({
    title: product ? product.name : "Product",
    description: product ? product.shortDescription : undefined,
  });

  if (!product) {
    return <Navigate to="/shop" replace />;
  }

  const specs = Object.entries(product.specifications || {}).filter(
    ([, value]) => value && !String(value).startsWith("ADD_")
  );

  return (
    <section className="section product-detail">
      <div className="container">
        <nav className="product-detail__breadcrumb" aria-label="Breadcrumb">
          <Link to="/shop">Shop</Link> <span aria-hidden="true">/</span> <span>{product.name}</span>
        </nav>

        <div className="product-detail__grid">
          <div className="product-detail__media">
            <PlaceholderPanel label={product.name} ratio="1 / 1" slats={8} />
          </div>

          <div className="product-detail__info">
            <h1>{product.name}</h1>
            <p className="product-detail__price">{formatCurrency(product.price)}</p>
            <p className="product-detail__desc">{product.description}</p>

            {specs.length > 0 ? (
              <dl className="product-detail__specs">
                {specs.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="product-detail__specs-empty">
                Detailed specifications for this product haven't been added yet.
              </p>
            )}

            <div className="product-detail__actions">
              <QuantitySelector
                quantity={quantity}
                onIncrement={() => setQuantity((q) => q + 1)}
                onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
                onChange={(v) => setQuantity(v === "" ? "" : v)}
                label={`${product.name} quantity`}
              />
              <Button
                onClick={() => addItem(product.id, Number(quantity) || 1)}
                disabled={!quantity || Number(quantity) < 1}
              >
                Add to Bag
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
