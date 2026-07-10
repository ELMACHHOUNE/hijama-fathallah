import { type ButtonHTMLAttributes, forwardRef } from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "../lib/utils"

const variants = {
  primary:
    "bg-teal-600 text-[#F3F0EE] border-[1.5px] border-teal-600 shadow-sm hover:bg-teal-700 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2",
  outline:
    "bg-white text-velvet border-[1.5px] border-teal-600 shadow-sm hover:bg-[#F3F0EE] focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2",
  ghost:
    "text-charcoal hover:bg-[#F3F0EE] hover:text-velvet focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2",
  whatsapp:
    "bg-whatsapp text-white border-0 shadow-whatsapp hover:brightness-110 focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2",
}

const sizes = {
  default: "h-10 px-6 py-1.5 text-base font-medium",
  sm: "h-9 rounded-[20px] px-4 text-sm",
  lg: "h-12 px-8 py-2 text-base font-medium",
  xl: "h-14 px-10 py-3 text-base font-semibold",
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  asChild?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-[20px] transition-colors",
          "focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button }
