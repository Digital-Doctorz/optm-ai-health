import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * @param {{ className?: string, children?: React.ReactNode }} props
 * @param {React.ForwardedRef<HTMLDivElement>} ref
 */
const Card = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("rounded-xl border bg-card text-card-foreground shadow", className)}
    {...props}>
    {children}
  </div>
))
Card.displayName = "Card"

/**
 * @param {{ className?: string, children?: React.ReactNode }} props
 * @param {React.ForwardedRef<HTMLDivElement>} ref
 */
const CardHeader = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}>
    {children}
  </div>
))
CardHeader.displayName = "CardHeader"

/**
 * @param {{ className?: string, children?: React.ReactNode }} props
 * @param {React.ForwardedRef<HTMLDivElement>} ref
 */
const CardTitle = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props}>
    {children}
  </div>
))
CardTitle.displayName = "CardTitle"

/**
 * @param {{ className?: string, children?: React.ReactNode }} props
 * @param {React.ForwardedRef<HTMLDivElement>} ref
 */
const CardDescription = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}>
    {children}
  </div>
))
CardDescription.displayName = "CardDescription"

/**
 * @param {{ className?: string, children?: React.ReactNode }} props
 * @param {React.ForwardedRef<HTMLDivElement>} ref
 */
const CardContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props}>
    {children}
  </div>
))
CardContent.displayName = "CardContent"

/**
 * @param {{ className?: string, children?: React.ReactNode }} props
 * @param {React.ForwardedRef<HTMLDivElement>} ref
 */
const CardFooter = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}>
    {children}
  </div>
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
