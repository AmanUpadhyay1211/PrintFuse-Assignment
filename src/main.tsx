import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { Provider } from "react-redux"
import { ClerkProvider } from "@clerk/clerk-react"
import { ThemeProvider } from "./components/theme-provider.tsx"
import App from "./App.tsx"
import { store } from "./redux/store.ts"
import "./index.css"

// Import your publishable key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || "pk_test_your-key-here"

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key")
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <Provider store={store}>
        <BrowserRouter>
          <ThemeProvider defaultTheme="light" storageKey="producthub-ui-theme">
            <App />
          </ThemeProvider>
        </BrowserRouter>
      </Provider>
    </ClerkProvider>
  </React.StrictMode>,
)
