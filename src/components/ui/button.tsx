import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] text-[13px] font-semibold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "button-orb-fill bg-[#001391] text-white hover:text-[#001391] [--button-orb-fill:#ffffff]",
        destructive:
          "button-orb-fill bg-destructive text-destructive-foreground hover:text-black [--button-orb-fill:#ffffff]",
        outline:
          "button-orb-fill border border-[#001391] bg-white text-[#001391] hover:text-white [--button-orb-fill:#001391]",
        secondary:
          "button-orb-fill bg-white text-[#004481] hover:text-white [--button-orb-fill:#001391]",
        ghost: "button-orb-fill text-[#001391] hover:text-white [--button-orb-fill:#001391]",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-8 px-5",
        sm: "h-8 px-5",
        lg: "h-8 px-5",
        icon: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
