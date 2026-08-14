import { useEffect, useRef } from "react";
import { useBag } from "../hooks/BagContext";
import QuantitySelector from "./QuantitySelector";
import PlaceholderPanel from "./PlaceholderPanel";
import Button from "./Button";
import { formatCurrency } from "../utils/validators";
import "./BagDrawer.css";

export default function BagDrawer() {
  const {
    isDrawerOpen,
    closeDrawer,
    items,
    subtotal,
    incrementItem,
    decrementItem,
    removeItem,
  } = useBag();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isDrawerOpen) closeBtnRef.current?.focus();
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <>
      <div
        className={`bag-drawer__overlay${isDrawerOpen ? " is-open" : ""}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        className={`bag-drawer${isDrawerOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <div className="bag-drawer__header">
          <h3>Your Bag</h3>
          <button ref={closeBtnRef} type="button" className="bag-drawer__close" onClick={closeDrawer} aria-label="Close bag">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="bag-drawer__empty">
            <p>Your bag is currently empty.</p>
            <Button to="/shop" onClick={closeDrawer}>Browse Products</Button>
          </div>
        ) : (
          <>
            <ul className="bag-drawer__list">
              {items.map((item) => (
                <li key={item.productId} className="bag-drawer__item">
                  <div className="bag-drawer__item-media">
                    <PlaceholderPanel label={item.name} ratio="1 / 1" slats={4} />
                  </div>
                  <div className="bag-drawer__item-body">
                    <div className="bag-drawer__item-top">
                      <span className="bag-drawer__item-name">{item.name}</span>
                      <button
                        type="button"
                        className="bag-drawer__item-remove"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`Remove ${item.name} from bag`}
                      >
                        Remove
                      </button>
                    </div>
                    <span className="bag-drawer__item-price">{formatCurrency(item.unitPrice)} each</span>
                    <div className="bag-drawer__item-bottom">
                      <QuantitySelector
                        quantity={item.quantity}
                        onIncrement={() => incrementItem(item.productId)}
                        onDecrement={() => decrementItem(item.productId)}
                        label={`${item.name} quantity`}
                      />
                      <span className="bag-drawer__item-total">{formatCurrency(item.total)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="bag-drawer__footer">
              <div className="bag-drawer__subtotal">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <Button to="/bag" onClick={closeDrawer} variant="secondary" className="bag-drawer__view">
                View Bag
              </Button>
              <Button to="/checkout" onClick={closeDrawer} className="bag-drawer__checkout">
                Proceed to Checkout
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
