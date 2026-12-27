import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import "./App.css";
import { CartProvider } from "react-use-cart";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);
