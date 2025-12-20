"use client"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { ComponentProps, ReactNode } from "react"

interface LoaderButtonProps extends ComponentProps<"button"> {
  isLoading?: boolean
  loadingText?: string
  variant?: "link" | "default" | "destructive" | "outline" | "secondary" | "ghost" | null | undefined
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg" | null | undefined
  children: ReactNode
}

export function LoaderButton({
  isLoading,
  loadingText = "Loading...",
  variant = "default",
  size = "default",
  children,
  ...props
}: LoaderButtonProps) {
  return (
    <Button {...props} variant={variant} disabled={isLoading || props.disabled} size={size}>
      {isLoading ? (
        <span className="flex items-center gap-2">
          <Spinner />
          {loadingText}
        </span>
      ) : (
        children
      )}
    </Button>
  )
}
