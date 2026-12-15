import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap outline-none transition-[background-color,color,box-shadow,transform] duration-500 ease-soft focus-visible:ring-[3px] focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-terracotta text-sand hover:bg-terracotta-deep",
        light: "bg-sand text-sea hover:bg-white",
        outline: "border border-sea/20 text-sea hover:border-sea/40 hover:bg-sea/5",
        "outline-light": "border border-sand/40 text-sand backdrop-blur-sm hover:border-sand/70 hover:bg-sand/10",
        ghost: "text-sea hover:bg-sea/5",
        cta: "bg-cta text-on-cta hover:opacity-90",
        plain: "rounded-none px-0 text-on-field underline-offset-[6px] hover:underline",
        link: "rounded-none px-0 text-sea underline decoration-gold/60 underline-offset-[6px] hover:decoration-terracotta",
      },
      size: {
        default: "h-11 px-6 text-[0.9375rem]",
        sm: "h-9 px-4 text-sm",
        lg: "h-13 px-7 text-base",
        icon: "size-11",
        "icon-lg": "size-13",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
