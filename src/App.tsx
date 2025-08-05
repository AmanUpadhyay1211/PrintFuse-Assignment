"use client"

import { Routes, Route } from "react-router-dom"
import { SignedIn, SignedOut } from "@clerk/clerk-react"
import LandingPage from "./pages/LandingPage"
import CatalogPage from "./pages/CatalogPage"
import ProductDetailPage from "./pages/ProductDetailPage"
import { useAuth, useUser } from "@clerk/clerk-react"
import { useEffect } from "react"

function App() {
  const { isSignedIn } = useAuth()
  const { user } = useUser()

  // Simulate user sync to backend after login
  useEffect(() => {
    if (isSignedIn && user) {
      const syncUserToBackend = async () => {
        try {
          // Simulate API call with timeout
          await new Promise((resolve) => setTimeout(resolve, 1000))

          const userData = {
            clerkId: user.id,
            name: user.fullName || user.firstName || "Unknown",
            email: user.emailAddresses[0]?.emailAddress || "unknown@example.com",
          }

          console.log("Syncing user to backend:", userData)

          // Simulate POST /api/users
          const response = await fetch("/api/users", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
          }).catch(() => {
            // Simulate successful response since backend doesn't exist yet
            return { ok: true, json: () => Promise.resolve({ success: true }) }
          })

          console.log("User sync completed:", (await response.json?.()) || { success: true })
        } catch (error) {
          console.error("User sync failed:", error)
        }
      }

      syncUserToBackend()
    }
  }, [isSignedIn, user])

  return (
    <div className="min-h-screen">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <SignedOut>
                <LandingPage />
              </SignedOut>
              <SignedIn>
                <CatalogPage />
              </SignedIn>
            </>
          }
        />
        <Route
          path="/catalog"
          element={
            <SignedIn>
              <CatalogPage />
            </SignedIn>
          }
        />
        <Route
          path="/product/:id"
          element={
            <SignedIn>
              <ProductDetailPage />
            </SignedIn>
          }
        />
      </Routes>
    </div>
  )
}

export default App
