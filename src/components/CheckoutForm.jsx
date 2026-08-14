import { useState } from "react";
import { validateDeliveryAddress } from "../utils/validateDeliveryAddress";
import { isRequired, isValidEmail, isValidPhone, isValidZip } from "../utils/validators";
import Button from "./Button";
import "./CheckoutForm.css";

const initialValues = {
  name: "",
  phone: "",
  email: "",
  street: "",
  city: "Portland",
  state: "OR",
  zipCode: "",
  notes: "",
};

export default function CheckoutForm({ onSubmit, submitting }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [deliveryResult, setDeliveryResult] = useState(null);
  const [addressChecked, setAddressChecked] = useState(false);

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setAddressChecked(false);
    setDeliveryResult(null);
  };

  const validateFields = () => {
    const next = {};
    if (!isRequired(values.name)) next.name = "Please enter your full name.";
    if (!isValidPhone(values.phone)) next.phone = "Please enter a valid phone number.";
    if (!isValidEmail(values.email)) next.email = "Please enter a valid email address.";
    if (!isRequired(values.street)) next.street = "Please enter your street address.";
    if (!isRequired(values.city)) next.city = "Please enter your city.";
    if (!isRequired(values.state)) next.state = "Please enter your state.";
    if (!isValidZip(values.zipCode)) next.zipCode = "Please enter a valid ZIP code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const checkDelivery = () => {
    const result = validateDeliveryAddress(values);
    setDeliveryResult(result);
    setAddressChecked(true);
    return result;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fieldsValid = validateFields();
    const delivery = checkDelivery();

    if (!fieldsValid || !delivery.valid) return;

    onSubmit({
      customer: { name: values.name, phone: values.phone, email: values.email },
      delivery: {
        street: values.street,
        city: values.city,
        state: values.state,
        zipCode: values.zipCode,
        notes: values.notes,
      },
    });
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="checkout-form__section">
        <legend>Contact Information</legend>

        <div className="checkout-form__field">
          <label htmlFor="name">Full name</label>
          <input id="name" value={values.name} onChange={handleChange("name")} aria-invalid={Boolean(errors.name)} />
          {errors.name ? <p className="checkout-form__error">{errors.name}</p> : null}
        </div>

        <div className="checkout-form__row">
          <div className="checkout-form__field">
            <label htmlFor="phone">Phone number</label>
            <input id="phone" type="tel" value={values.phone} onChange={handleChange("phone")} aria-invalid={Boolean(errors.phone)} />
            {errors.phone ? <p className="checkout-form__error">{errors.phone}</p> : null}
          </div>
          <div className="checkout-form__field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={values.email} onChange={handleChange("email")} aria-invalid={Boolean(errors.email)} />
            {errors.email ? <p className="checkout-form__error">{errors.email}</p> : null}
          </div>
        </div>
      </fieldset>

      <fieldset className="checkout-form__section">
        <legend>Delivery Address</legend>

        <div className="checkout-form__field">
          <label htmlFor="street">Street address</label>
          <input id="street" value={values.street} onChange={handleChange("street")} aria-invalid={Boolean(errors.street)} />
          {errors.street ? <p className="checkout-form__error">{errors.street}</p> : null}
        </div>

        <div className="checkout-form__row checkout-form__row--three">
          <div className="checkout-form__field">
            <label htmlFor="city">City</label>
            <input id="city" value={values.city} onChange={handleChange("city")} aria-invalid={Boolean(errors.city)} />
            {errors.city ? <p className="checkout-form__error">{errors.city}</p> : null}
          </div>
          <div className="checkout-form__field">
            <label htmlFor="state">State</label>
            <input id="state" value={values.state} onChange={handleChange("state")} maxLength={2} aria-invalid={Boolean(errors.state)} />
            {errors.state ? <p className="checkout-form__error">{errors.state}</p> : null}
          </div>
          <div className="checkout-form__field">
            <label htmlFor="zipCode">ZIP code</label>
            <input id="zipCode" value={values.zipCode} onChange={handleChange("zipCode")} aria-invalid={Boolean(errors.zipCode)} />
            {errors.zipCode ? <p className="checkout-form__error">{errors.zipCode}</p> : null}
          </div>
        </div>

        <Button type="button" variant="secondary" size="sm" onClick={checkDelivery}>
          Check Delivery Availability
        </Button>

        {addressChecked && deliveryResult ? (
          <p
            className={`checkout-form__delivery-result ${deliveryResult.valid ? "is-valid" : "is-invalid"}`}
            role="status"
          >
            {deliveryResult.message}
          </p>
        ) : null}

        <div className="checkout-form__field">
          <label htmlFor="notes">Delivery notes (optional)</label>
          <textarea id="notes" rows={3} value={values.notes} onChange={handleChange("notes")} />
        </div>
      </fieldset>

      <Button type="submit" loading={submitting} disabled={submitting} className="checkout-form__submit">
        Continue / Place Order
      </Button>
    </form>
  );
}
