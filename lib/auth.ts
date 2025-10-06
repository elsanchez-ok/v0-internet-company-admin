"use client"

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") {
    console.log("[v0] isAuthenticated called on server, returning false")
    return false
  }
  try {
    const isAuth = localStorage.getItem("isAuthenticated") === "true"
    console.log("[v0] isAuthenticated check:", isAuth)
    return isAuth
  } catch (error) {
    console.log("[v0] isAuthenticated error:", error)
    return false
  }
}

export function getUserEmail(): string | null {
  if (typeof window === "undefined") {
    console.log("[v0] getUserEmail called on server, returning null")
    return null
  }
  try {
    const email = localStorage.getItem("userEmail")
    console.log("[v0] getUserEmail:", email)
    return email
  } catch (error) {
    console.log("[v0] getUserEmail error:", error)
    return null
  }
}

export function logout(): void {
  if (typeof window === "undefined") return
  try {
    console.log("[v0] Logging out user")
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userEmail")
  } catch (error) {
    console.log("[v0] logout error:", error)
  }
}

export function login(email: string): void {
  if (typeof window === "undefined") return
  try {
    console.log("[v0] Logging in user:", email)
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("userEmail", email)
    console.log("[v0] Login successful, localStorage updated")
  } catch (error) {
    console.log("[v0] login error:", error)
  }
}
