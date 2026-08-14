import { useState } from "react";
import Button from "./Button";
import { isRequired, isValidEmail, isValidPhone } from "../utils/validators";
import { submitContactMessage } from "../utils/contactService";
import "./ContactForm.css";

const initialState = { fullName: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | failure
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!isRequired(values.fullName)) next.fullName = "Please enter your full name.";
    if (!isValidEmail(values.email)) next.email = "Please enter a valid email address.";
    if (!isValidPhone(values.phone)) next.phone = "Please enter a valid phone number.";
    if (!isRequired(values.message)) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    const result = await submitContactMessage(values);
    setStatusMessage(result.message);

    if (result.success) {
      setStatus("success");
      setValues(initialState);
    } else {
      setStatus("failure");
    }
  };

  if (status === "success") {
    return (
      <div className="contact-form__success" role="status">
        <h3>Message received</h3>
        <p>{statusMessage}</p>
        <Button variant="secondary" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__field">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          type="text"
          value={values.fullName}
          onChange={handleChange("fullName")}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
        />
        {errors.fullName ? <p className="contact-form__error" id="fullName-error">{errors.fullName}</p> : null}
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? <p className="contact-form__error" id="email-error">{errors.email}</p> : null}
        </div>

        <div className="contact-form__field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone ? <p className="contact-form__error" id="phone-error">{errors.phone}</p> : null}
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="subject">Subject</label>
        <input id="subject" type="text" value={values.subject} onChange={handleChange("subject")} />
      </div>

      <div className="contact-form__field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={handleChange("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? <p className="contact-form__error" id="message-error">{errors.message}</p> : null}
      </div>

      {status === "failure" ? (
        <p className="contact-form__banner contact-form__banner--error" role="alert">
          {statusMessage}
        </p>
      ) : null}

      <Button type="submit" loading={status === "loading"} disabled={status === "loading"}>
        Send Message
      </Button>
    </form>
  );
}
