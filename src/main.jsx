import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { ClerkProvider } from '@clerk/react'
import { dark } from '@clerk/ui/themes'



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider appearance={{
     theme: dark,
   }}
    publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  </StrictMode>,
);