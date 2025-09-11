import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./router/router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import AuthProvider from "./providers/AuthProvider";
import { PrimeReactProvider } from "primereact/api";
import { GoogleOAuthProvider } from "@react-oauth/google"; // ✅ Import Google provider
import { Slide, ToastContainer } from "react-toastify";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import EmailProvider from "./providers/EmailProvider";

const queryClient = new QueryClient();

const GOOGLE_CLIENT_ID = import.meta.env.VITE_CLIENT_ID; // Replace with your Google Client ID

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <QueryClientProvider client={queryClient}>
        <PrimeReactProvider>
          <AuthProvider>
            <EmailProvider>
              <RouterProvider router={router} />
            </EmailProvider>
          </AuthProvider>
        </PrimeReactProvider>
        {/* <ReactQueryDevtools initialIsOpen={false} /> */}
        <ToastContainer position="top-center" draggable transition={Slide} />
      </QueryClientProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);
