import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { leaveInAppBrowser } from "./utils/inAppBrowser";

// Opened from Instagram & co. on Android: move to Chrome before anything loads
leaveInAppBrowser();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
