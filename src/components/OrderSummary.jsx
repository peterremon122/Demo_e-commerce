import { formatCurrency } from "../utils/validators";
import "./OrderSummary.css";

export default function OrderSummary({ items, subtotal, title = "Order Summary" }) {
  return (
    <div className="order-summary">
      <h3>{title}</h3>
      <ul className="order-summary__list">
        {items.map((item) => (
          <li key={item.productId} className="order-summary__item">
            <div className="order-summary__item-info">
              <span className="order-summary__item-name">{item.name}</span>
              <span className="order-summary__item-meta">
                Qty {item.quantity} × {formatCurrency(item.unitPrice)}
              </span>
            </div>
            <span className="order-summary__item-total">{formatCurrency(item.total)}</span>
          </li>
        ))}
      </ul>
      <div className="order-summary__subtotal">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      <p className="order-summary__note">
        Delivery timing is coordinated after your order is placed. Payment is not collected on this
        page yet — see checkout notes below.
      </p>
    </div>
  );
}
