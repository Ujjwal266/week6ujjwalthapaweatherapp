import { useState } from "react";

const EMPTY = { name: "", email: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = "Enter an email address like name@example.com.";
  if (!values.message.trim()) errors.message = "Enter a message.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      // Demo only: there is no backend, so nothing leaves the browser.
      setSent(true);
      setValues(EMPTY);
    }
  };

  return (
    <section className="page page--narrow">
      <h1 className="page__title">Contact</h1>
      <p className="lede">Questions or feedback about Skycast? Send a note below.</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="contact-name" className="field__label">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            className="input"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name && <p id="contact-name-error" className="field__error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="contact-email" className="field__label">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            className="input"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && <p id="contact-email-error" className="field__error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="contact-message" className="field__label">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="6"
            className="input input--textarea"
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message && <p id="contact-message-error" className="field__error">{errors.message}</p>}
        </div>

        <button type="submit" className="button">Send message</button>

        <p className="form__success" role="status">
          {sent ? "Message sent. Thanks for getting in touch." : ""}
        </p>
      </form>
    </section>
  );
}
