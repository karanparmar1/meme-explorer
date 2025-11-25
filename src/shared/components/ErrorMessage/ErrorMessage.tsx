import type { ReactNode, HTMLAttributes } from "react";
import "./ErrorMessage.scss";

interface ErrorMessageProps extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryText?: string;
  className?: string;
  icon?: ReactNode;
  variant?: "error" | "warning" | "info";
}

export function ErrorMessage({
  title = "Oops!",
  message,
  onRetry,
  retryText = "Try Again",
  className = "",
  icon,
  variant = "error",
  ...props
}: ErrorMessageProps) {
  const defaultIcons = {
    error: "💥",
    warning: "⚠️",
    info: "ℹ️",
  };

  return (
    <div className={`error-message error-message--${variant} ${className}`.trim()} {...props}>
      <div className="error-message__icon">{icon ?? defaultIcons[variant]}</div>
      <h3 className="error-message__title">{title}</h3>
      <p className="error-message__text">{message}</p>
      {onRetry && (
        <button className="error-message__button" onClick={onRetry} type="button">
          {retryText} 🔄
        </button>
      )}
    </div>
  );
}
