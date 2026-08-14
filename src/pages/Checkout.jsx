import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import CheckoutForm from "../components/CheckoutForm";
import OrderSummary from "../components/OrderSummary";
import { useBag } from "../hooks/BagContext";
import { submitOrder } from "../utils/orderService";
import { useSeo } from "../hooks/useSeo";
import "./Checkout.css";

export default function Checkout() {
  useSeo({ title: "Checkout" });

  const { items, subtotal, clearBag } = useBag();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  if (items.length === 0) {
    return <Navigate to="/bag" replace />;
  }

  const handleSubmit = async ({ customer, delivery }) => {
    setSubmitting(true);
    setSubmitError(null);

    const order = {
      customer,
      delivery,
      items,
      subtotal,
      createdAt: new Date().toISOString(),
    };

    const result = await submitOrder(order);
    setSubmitting(false);

    if (!result.success) {
      setSubmitError(result.message);
      return;
    }

    clearBag();
    navigate("/order-confirmation", { state: { order, orderId: result.orderId } });
  };

  return (
    <section className="section checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        <div className="checkout-page__grid">
          <div className="checkout-page__form">
            <CheckoutForm onSubmit={handleSubmit} submitting={submitting} />
            {submitError ? (
              <p className="checkout-page__error" role="alert">{submitError}</p>
            ) : null}
            <p className="checkout-page__payment-note">
              Payment is not collected on this page yet. A secure payment step will be connected
              here once I Panel LLC's payment provider is set up on Hostinger.
            </p>
          </div>

          <OrderSummary items={items} subtotal={subtotal} />
        </div>
      </div>
    </section>
  );
}
