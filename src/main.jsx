import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { ThemeProvider } from "./components/context/ThemeContext";
import { AuthProvider } from "./components/context/AuthContext";

import App from "./App";
import "./index.css";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>         {/* Handles login / auth */}
      <ThemeProvider>      {/* Handles dark/light */}
        <BrowserRouter>    {/* Handles routing */}
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  </React.StrictMode>
);
