import { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  variant?: "primary" | "secondary" | "icon";
  size?: "sm" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
  arrowDirection?: "up-right" | "up" | "right" | "down" | "left" | "down-right" | "down-left" | "up-left";
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  showArrow = false,
  arrowDirection = "up-right",
  ...props
}: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed group";
  
  const variantClasses = {
    primary: "bg-black text-white hover:bg-gray-800 focus:ring-black rounded-full",
    secondary: "bg-white text-black border border-black hover:bg-gray-50 focus:ring-black rounded-full",
    icon: "bg-black text-white hover:bg-gray-800 focus:ring-black rounded-full aspect-square -ml-3",
  };
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    icon: {
      sm: "w-10 h-10",
      md: "w-12 h-12",
      lg: "w-14 h-14",
    },
  };
  
  const finalSizeClasses = variant === "icon" 
    ? `${sizeClasses.icon[size]} p-0`
    : sizeClasses[size];
  const gapClass = showArrow ? "gap-2" : "";
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${finalSizeClasses} ${gapClass} ${className}`}
      {...props}
    >
      <span className="relative inline-block overflow-hidden">
        {/* Top text: current to y-50 on hover */}
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {children}
        </span>
        {/* Bottom text: y50 to current on hover */}
        <span className="absolute left-0 top-0 block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
          {children}
        </span>
      </span>
      {showArrow && (
        <span className="inline-flex items-center justify-center transform transition-transform duration-300 ease-out group-hover:rotate-45">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
            className="w-5 h-5"
          >
            <path d="M246.67-244 200-290.67l402.67-402.66H236V-760h480v480h-66.67v-366.67L246.67-244Z" />
          </svg>
        </span>
      )}
    </button>
  );
}
