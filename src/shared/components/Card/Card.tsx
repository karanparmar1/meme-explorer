import type { ReactNode, HTMLAttributes, KeyboardEvent } from "react";
import "./Card.scss";

type DivAttributes = Omit<HTMLAttributes<HTMLDivElement>, "className" | "onClick" | "onKeyDown">;

interface CardProps extends DivAttributes {
  children: ReactNode;
  variant?: "default" | "interactive";
  onClick?: () => void;
  onKeyDown?: (e: KeyboardEvent<HTMLDivElement>) => void;
  className?: string;
}

export function Card({
  children,
  variant = "default",
  onClick,
  onKeyDown,
  className = "",
  ...props
}: CardProps) {
  const isInteractive = variant === "interactive" || onClick;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (isInteractive && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick?.();
    }
    onKeyDown?.(e);
  };

  return (
    <div
      className={`card card--${variant} ${className}`.trim()}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardImageProps extends HTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export function CardImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  ...props
}: CardImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={`card__image ${className}`.trim()}
      loading={loading}
      {...props}
    />
  );
}

CardImage.displayName = "Card.Image";

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className = "", ...props }: CardContentProps) {
  return (
    <div className={`card__content ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

CardContent.displayName = "Card.Content";

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function CardTitle({
  children,
  className = "",
  as: Component = "h3",
  ...props
}: CardTitleProps) {
  return (
    <Component className={`card__title ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}

CardTitle.displayName = "Card.Title";

interface CardMetaProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function CardMeta({ children, className = "", ...props }: CardMetaProps) {
  return (
    <div className={`card__meta ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

CardMeta.displayName = "Card.Meta";

interface CardMetaItemProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: "subtle" | "default";
  className?: string;
}

export function CardMetaItem({
  children,
  variant = "default",
  className = "",
  ...props
}: CardMetaItemProps) {
  return (
    <span className={`card__meta-item card__meta-item--${variant} ${className}`.trim()} {...props}>
      {children}
    </span>
  );
}
