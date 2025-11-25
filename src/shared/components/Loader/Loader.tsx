import type { ReactNode, HTMLAttributes } from "react";
import "./Loader.scss";

interface LoaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  message?: string;
  size?: "small" | "medium" | "large";
  className?: string;
  spinner?: ReactNode;
}

export function Loader({
  message = "Loading...",
  size = "medium",
  className = "",
  spinner,
  ...props
}: LoaderProps) {
  return (
    <div
      className={`loader loader--${size} ${className}`.trim()}
      role="status"
      aria-live="polite"
      aria-busy="true"
      {...props}
    >
      {spinner ?? (
        <div className="loader__spinner">
          <div className="loader__circle" />
          <div className="loader__circle" />
          <div className="loader__circle" />
        </div>
      )}
      {message && <p className="loader__message">{message}</p>}
    </div>
  );
}
