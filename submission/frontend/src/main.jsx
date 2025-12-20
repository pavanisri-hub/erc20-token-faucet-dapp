import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./utils/eval"; // 🔥 THIS LINE FIXES EVERYTHING

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
