import "./QuantitySelector.css";

export default function QuantitySelector({ quantity, onIncrement, onDecrement, onChange, min = 1, label }) {
  const handleInput = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (onChange) onChange(value === "" ? "" : Number(value));
  };

  const handleBlur = (e) => {
    const value = Number(e.target.value);
    if (onChange && (!Number.isFinite(value) || value < min)) {
      onChange(min);
    }
  };

  return (
    <div className="quantity-selector" role="group" aria-label={label || "Quantity"}>
      <button
        type="button"
        className="quantity-selector__btn"
        onClick={onDecrement}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <input
        className="quantity-selector__input"
        type="text"
        inputMode="numeric"
        value={quantity}
        onChange={handleInput}
        onBlur={handleBlur}
        aria-label="Quantity"
      />
      <button
        type="button"
        className="quantity-selector__btn"
        onClick={onIncrement}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
