import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary";
type Size = "md" | "lg";

interface ButtonProps {
    children: ReactNode;
    variant?: Variant;
    size?: Size;
    onClick?: () => void;
    href?: string;
    type?: "button" | "submit";
    className?: string;
    disabled?: boolean;
    ariaLabel?: string;
    target?: string;
    rel?: string;
}

const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

const sizes: Record<Size, string> = {
    md: "min-h-[48px] px-6 text-[17px]",
    lg: "min-h-[56px] px-8 text-[18px]",
};

const variants: Record<Variant, string> = {
    primary:
        "bg-primary text-white shadow-card hover:bg-primary-dark hover:shadow-card-hover",
    secondary:
        "bg-white text-primary border-2 border-primary hover:bg-primary-light",
    tertiary: "bg-transparent text-primary hover:underline underline-offset-4",
};

export function Button({
    children,
    variant = "primary",
    size = "md",
    onClick,
    href,
    type = "button",
    className = "",
    disabled = false,
    ariaLabel,
    target,
    rel,
}: ButtonProps) {
    const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

    if (href) {
        return (
            <a
                href={href}
                className={classes}
                aria-label={ariaLabel}
                target={target}
                rel={rel}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={classes}
            disabled={disabled}
            aria-label={ariaLabel}
        >
            {children}
        </button>
    );
}