//import React from "react";
//import ReactDOM from "react-dom/client";
//import App from "./App";

//const root = ReactDOM.createRoot(document.getElementById("root"));
//root.render(<App />);

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";           // Global CSS
import App from "./App";        // Main App component
import reportWebVitals from "./reportWebVitals"; // Optional: for performance measuring
import './index.css';  // Tailwind styles included

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: performance monitoring
reportWebVitals(console.log); // You can log to console or send to an endpoint
