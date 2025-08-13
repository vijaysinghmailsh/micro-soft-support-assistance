import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const msButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius)] text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[var(--shadow-soft)]",
        hero: "bg-gradient-to-r from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] text-white font-semibold hover:shadow-[var(--shadow-hover)] transform hover:-translate-y-0.5",
        call: "bg-gradient-to-r from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] text-white font-bold hover:shadow-[var(--shadow-hover)] transform hover:-translate-y-0.5 border-0",
        outline: "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
        ghost: "hover:bg-muted hover:text-muted-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        success: "bg-success text-success-foreground hover:bg-success/90",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-[var(--radius)] px-8 text-base",
        xl: "h-14 rounded-[var(--radius)] px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface MSButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof msButtonVariants> {
  asChild?: boolean
}

const MSButton = React.forwardRef<HTMLButtonElement, MSButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(msButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
MSButton.displayName = "MSButton"

export { MSButton, msButtonVariants }