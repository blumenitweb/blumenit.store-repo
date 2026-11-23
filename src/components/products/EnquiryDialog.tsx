import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styled from "styled-components";
import { toast } from "react-toastify";
import { API_BASE_URL } from "pages/api/hello";

/**
 * Product enquiry form (POST /product-enquiry/).
 *
 * Loaded with next/dynamic ({ ssr: false }) and only mounted after the user
 * clicks an enquiry button, so it costs nothing on page load. Kept free of
 * formik/yup/MUI on purpose: plain state + native inputs.
 *
 * Rendered in a portal. React events from a portal still bubble to the React
 * parents (e.g. a product card's <Link>), so the root stops propagation.
 */

type Fields = "name" | "phone" | "email" | "message";
type Errors = Partial<Record<Fields | "product" | "form", string>>;

export interface EnquiryDialogProps {
  productId: number | string;
  productTitle?: string;
  onClose: () => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (v: Record<Fields, string>): Errors => {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.phone.trim()) e.phone = "Please enter your phone number.";
  else if (v.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!v.message.trim()) e.message = "Please enter a message.";
  return e;
};

const firstMessage = (value: unknown): string | undefined => {
  if (Array.isArray(value)) return value.length ? String(value[0]) : undefined;
  if (typeof value === "string") return value;
  return undefined;
};

const stop = (e: React.SyntheticEvent) => e.stopPropagation();

const EnquiryDialog: React.FC<EnquiryDialogProps> = ({ productId, productTitle, onClose }) => {
  const [values, setValues] = useState<Record<Fields, string>>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const firstInput = useRef<HTMLInputElement>(null);

  // Focus the first field, close on Escape, lock page scroll while open.
  useEffect(() => {
    firstInput.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleChange = (field: Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (submitting) return;

    const clientErrors = validate(values);
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch(`${API_BASE_URL}/product-enquiry/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: Number(productId),
          name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      if (res.status === 201) {
        toast("Your enquiry has been submitted. We'll get back to you soon.", {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: true,
        });
        onClose();
        return;
      }

      if (res.status === 429) {
        setErrors({ form: "Too many enquiries. Please try again later." });
        return;
      }

      if (res.status === 400) {
        const data = await res.json().catch(() => ({}));
        const next: Errors = {};
        (["name", "phone", "email", "message", "product"] as const).forEach((k) => {
          const msg = firstMessage(data?.[k]);
          if (msg) next[k] = msg;
        });
        const general = firstMessage(data?.non_field_errors) || firstMessage(data?.detail);
        if (general) next.form = general;
        if (!Object.keys(next).length) next.form = "Please check the form and try again.";
        setErrors(next);
        return;
      }

      setErrors({ form: "Something went wrong. Please try again." });
    } catch {
      setErrors({ form: "Network error. Please check your connection and try again." });
    } finally {
      setSubmitting(false);
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <Backdrop
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      onMouseDown={stop}
      onKeyDown={stop}
    >
      <Panel
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-dialog-title"
        onClick={stop}
      >
        <CloseButton type="button" aria-label="Close enquiry form" onClick={onClose}>
          ×
        </CloseButton>
        <h2 id="enquiry-dialog-title">Product Enquiry</h2>
        {productTitle && <ProductName>{productTitle}</ProductName>}

        <form onSubmit={handleSubmit} noValidate>
          <Field>
            <label htmlFor="enq-name">Name</label>
            <input
              id="enq-name"
              ref={firstInput}
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "enq-name-err" : undefined}
            />
            {errors.name && <ErrorText id="enq-name-err">{errors.name}</ErrorText>}
          </Field>

          <Field>
            <label htmlFor="enq-phone">Phone</label>
            <input
              id="enq-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+971 11 111 1111"
              value={values.phone}
              onChange={handleChange("phone")}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "enq-phone-err" : undefined}
            />
            {errors.phone && <ErrorText id="enq-phone-err">{errors.phone}</ErrorText>}
          </Field>

          <Field>
            <label htmlFor="enq-email">Email</label>
            <input
              id="enq-email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "enq-email-err" : undefined}
            />
            {errors.email && <ErrorText id="enq-email-err">{errors.email}</ErrorText>}
          </Field>

          <Field>
            <label htmlFor="enq-message">Message</label>
            <textarea
              id="enq-message"
              rows={4}
              value={values.message}
              onChange={handleChange("message")}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "enq-message-err" : undefined}
            />
            {errors.message && <ErrorText id="enq-message-err">{errors.message}</ErrorText>}
          </Field>

          {(errors.product || errors.form) && (
            <FormError role="alert">{errors.product || errors.form}</FormError>
          )}

          <SubmitButton type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Send Enquiry"}
          </SubmitButton>
        </form>
      </Panel>
    </Backdrop>,
    document.body
  );
};

export default EnquiryDialog;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1300;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  cursor: default;
`;

const Panel = styled.div`
  position: relative;
  width: 100%;
  max-width: 440px;
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  background: #fff;
  border-radius: 8px;
  padding: 24px 20px 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  text-align: left;
  color: #2b3445;

  h2 {
    margin: 0 0 4px;
    font-size: 20px;
    font-weight: 700;
    color: #0f3460;
  }
`;

const ProductName = styled.p`
  margin: 0 0 16px;
  font-size: 13px;
  color: #4b566b;
  line-height: 1.4;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 8px;
  right: 10px;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  font-size: 26px;
  line-height: 1;
  color: #4b566b;
  cursor: pointer;
`;

const Field = styled.div`
  margin-bottom: 12px;

  label {
    display: block;
    margin-bottom: 4px;
    font-size: 13px;
    font-weight: 600;
  }

  input,
  textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 9px 12px;
    /* 16px stops iOS from zooming on focus */
    font-size: 16px;
    font-family: inherit;
    border: 1px solid #dae1e7;
    border-radius: 5px;
    outline: none;
    color: inherit;
    background: #fff;
  }

  textarea {
    resize: vertical;
  }

  input:focus,
  textarea:focus {
    border-color: #0f3460;
  }

  input[aria-invalid="true"],
  textarea[aria-invalid="true"] {
    border-color: #e94560;
  }
`;

const ErrorText = styled.span`
  display: block;
  margin-top: 4px;
  font-size: 12px;
  color: #e94560;
`;

const FormError = styled.div`
  margin-bottom: 12px;
  padding: 8px 10px;
  border-radius: 5px;
  font-size: 13px;
  background: #fdecee;
  color: #b3263a;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 42px;
  border: none;
  border-radius: 5px;
  background: #0f3460;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.7;
    cursor: wait;
  }
`;
