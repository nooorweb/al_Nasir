import Link from "next/link";

const Button = ({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  ...props
}) => {
  const baseClasses = "btn-base button-font whitespace-nowrap";

  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    accent: "btn-accent",
    outline: "btn-secondary",
    ghost:
      "border border-white/35 bg-white/10 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/20",
    danger: "bg-error-red text-white hover:bg-error-strong",
    success: "bg-success-green text-white hover:bg-navy",
  };

  const sizes = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm",
    xl: "px-7 py-3.5 text-base",
  };

  const disabledClasses = disabled ? "cursor-not-allowed opacity-50" : "";

  const buttonClasses = `${baseClasses} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${disabledClasses} ${className}`;

  if (href) {
    return (
      <Link href={href} className={buttonClasses} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={buttonClasses} onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  );
};

export default Button;
