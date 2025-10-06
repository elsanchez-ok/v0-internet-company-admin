"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { isAuthenticated } from "@/lib/auth"
import { Spinner } from "@/components/ui/spinner"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    console.log("[v0] AuthGuard: Starting authentication check")

    // Small delay to ensure localStorage is ready
    const timer = setTimeout(() => {
      const authenticated = isAuthenticated()
      console.log("[v0] AuthGuard: Authentication result:", authenticated)

      if (!authenticated) {
        console.log("[v0] AuthGuard: Not authenticated, redirecting to login")
        router.replace("/login")
      } else {
        console.log("[v0] AuthGuard: Authenticated, showing content")
        setIsAuthorized(true)
      }
      setIsChecking(false)
    }, 100)

    return () => clearTimeout(timer)
  }, [router])

  if (isChecking) {
    console.log("[v0] AuthGuard: Showing loading state")
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Spinner className="h-8 w-8 mx-auto" />
          <p className="text-muted-foreground">Verificando autenticación...</p>
        </div>
      </div>
    )
  }

  if (!isAuthorized) {
    console.log("[v0] AuthGuard: Not authorized, showing nothing")
    return null
  }

  console.log("[v0] AuthGuard: Rendering children")
  return <>{children}</>
}
