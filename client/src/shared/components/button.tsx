import { cn } from "../lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
  secondary: "bg-white text-blackhover:bg-gray-200",
  outline: "border border-gray-300 text-gray-800 bg-white hover:bg-gray-50",
  ghost: "text-gray-600 hover:bg-gray-100",
};

const Button = ({
  children,
  type = "button",
  variant = "primary",
  className,
  ...rest
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={cn(
        "w-full flex items-center justify-center gap-2 py-3 rounded-full text-base font-semibold transition",
        variantClasses[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
