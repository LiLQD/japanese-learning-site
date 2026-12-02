import { useState, type ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"input">, "id" | "type"> & {
  id: string;
  label: string;
  error?: string;
};

export default function PasswordField({
  id,
  label,
  error,
  ...inputProps
}: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-password">
        <input
          {...inputProps}
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <button
          type="button"
          aria-controls={id}
          aria-label={`${visible ? "Ẩn" : "Hiện"} ${label.toLowerCase()}`}
          onClick={() => setVisible(!visible)}
        >
          {visible ? "Ẩn" : "Hiện"}
        </button>
      </div>
      {error && (
        <p className="auth-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
