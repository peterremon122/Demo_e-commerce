import { Link } from "react-router-dom";
import Button from "../components/Button";
import QuantitySelector from "../components/QuantitySelector";
import PlaceholderPanel from "../components/PlaceholderPanel";
import { useBag } from "../hooks/BagContext";
import { formatCurrency } from "../utils/validators";
import { useSeo } from "../hooks/useSeo";
import "./Bag.css";

export default function Bag() {
  useSeo({ title: "Shopping Bag" });

  const { items, subtotal, incrementItem, decrementItem, setQuantity, removeItem } = useBag();

  if (items.length === 0) {
    return (
      <section className="section bag-page bag-page--empty">
        <div className="container bag-empty">
          <h1>Your Bag</h1>
          <p>Your bag is currently empty.</p>
          <Button to="/shop">Browse Products</Button>
        </div>
      </section>
    );
  }

  return (
    <section className="section bag-page">
      <div className="container">
        <h1>Your Bag</h1>

        <div className="bag-page__grid">
          <ul className="bag-page__list">
            {items.map((item) => (
              <li key={item.productId} className="bag-page__item">
                <div className="bag-page__item-media">
                  <PlaceholderPanel label={item.name} ratio="1 / 1" slats={5} />
                </div>

                <div className="bag-page__item-info">
                  <div className="bag-page__item-top">
                    <span className="bag-page__item-name">{item.name}</span>
                    <button
                      type="button"
                      className="bag-page__item-remove"
                      onClick={() => removeItem(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                  <span className="bag-page__item-price">{formatCurrency(item.unitPrice)} each</span>
                </div>

                <QuantitySelector
                  quantity={item.quantity}
                  onIncrement={() => incrementItem(item.productId)}
                  onDecrement={() => decrementItem(item.productId)}
                  onChange={(v) => setQuantity(item.productId, v)}
                  label={`${item.name} quantity`}
                />

                <span className="bag-page__item-total">{formatCurrency(item.total)}</span>
              </li>
            ))}
          </ul>

          <aside className="bag-page__summary">
            <div className="bag-page__subtotal">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <Button to="/checkout" className="bag-page__checkout">Proceed to Checkout</Button>
            <Link to="/shop" className="bag-page__continue">Continue shopping</Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
