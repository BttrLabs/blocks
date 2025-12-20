import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function absoluteUrl(path: string) {
  if (typeof window !== "undefined") {
    return new URL(path, window.location.origin).toString()
  }

  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  return new URL(path, base).toString()
}