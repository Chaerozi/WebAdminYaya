import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";

import { RegistrationProvider } from "./context/RegistrationContext";
import { LandingContentProvider } from "./context/LandingContentContext";
import { CertificateContentProvider } from "./context/CertificateContentContext";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <RegistrationProvider>
        <LandingContentProvider>
          <CertificateContentProvider>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  borderRadius: "12px",
                  padding: "14px",
                  fontSize: "14px",
                },
                success: {
                  style: {
                    background: "#16a34a",
                    color: "#fff",
                  },
                },
                error: {
                  style: {
                    background: "#dc2626",
                    color: "#fff",
                  },
                },
              }}
            />
          </CertificateContentProvider>
        </LandingContentProvider>
      </RegistrationProvider>
    </BrowserRouter>
  </React.StrictMode>
);
