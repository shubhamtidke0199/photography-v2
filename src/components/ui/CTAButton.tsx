import { Link } from "react-router";

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export default function CTAButton({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
}: Props) {
  const base =
    "cta-link group cursor-pointer border-none bg-transparent p-0";

  const variants = {
    primary: "text-studio-ivory",
    secondary: "text-studio-bg",
    ghost: "text-studio-muted hover:text-studio-ivory",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (href?.startsWith("/")) {
    return (
      <Link to={href} className={cls} data-cursor="cta">
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={cls} data-cursor="cta">
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls} data-cursor="cta">
      {children}
    </button>
  );
}
