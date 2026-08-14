import { useState } from "react";
import { validateDeliveryAddress } from "../utils/validateDeliveryAddress";
import Button from "./Button";
import "./DeliveryValidator.css";

/**
 * Standalone address-availability checker. Used on the Delivery & Contact
 * page ("Check Delivery Availability") and can be reused anywhere a
 * lightweight, non-checkout availability check is useful.
 */
export default function DeliveryValidator() {
  const [address, setAddress] = useState({ street: "", city: "", state: "OR", zipCode: "" });
  const [result, setResult] = useState(null);

  const handleChange = (field) => (e) => {
    setAddress((prev) => ({ ...prev, [field]: e.target.value }));
    setResult(null);
  };

  const handleCheck = (e) => {
    e.preventDefault();
    setResult(validateDeliveryAddress(address));
  };

  return (
    <form className="delivery-validator" onSubmit={handleCheck}>
      <div className="delivery-validator__row">
        <label>
          Street address
          <input type="text" value={address.street} onChange={handleChange("street")} placeholder="123 Main St" />
        </label>
      </div>
      <div className="delivery-validator__row delivery-validator__row--split">
        <label>
          City
          <input type="text" value={address.city} onChange={handleChange("city")} placeholder="Portland" />
        </label>
        <label>
          State
          <input type="text" value={address.state} onChange={handleChange("state")} placeholder="OR" maxLength={2} />
        </label>
        <label>
          ZIP code
          <input type="text" value={address.zipCode} onChange={handleChange("zipCode")} placeholder="97201" />
        </label>
      </div>

      <Button type="submit">Check Delivery Availability</Button>

      {result ? (
        <p
          className={`delivery-validator__result ${result.valid ? "is-valid" : "is-invalid"}`}
          role="status"
        >
          {result.message}
        </p>
      ) : null}
    </form>
  );
}
