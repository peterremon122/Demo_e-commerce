import { Link } from "react-router-dom";
import PlaceholderPanel from "./PlaceholderPanel";
import Button from "./Button";
import { useBag } from "../hooks/BagContext";
import { formatCurrency } from "../utils/validators";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addItem } = useBag();

  return (
    <article className="product-card">
      <Link to={`/shop/${product.id}`} className="product-card__media" tabIndex={-1} aria-hidden="true">
        <PlaceholderPanel label={product.name} tone="default" ratio="1 / 1" slats={6} />
      </Link>

      <div className="product-card__body">
        <h3 className="product-card__name">
          <Link to={`/shop/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-card__desc">{product.shortDescription}</p>

        <div className="product-card__footer">
          <span className="product-card__price">{formatCurrency(product.price)}</span>
          <div className="product-card__actions">
            <Link to={`/shop/${product.id}`} className="product-card__details">
              Details
            </Link>
            <Button size="sm" onClick={() => addItem(product.id, 1)}>
              Add to Bag
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
