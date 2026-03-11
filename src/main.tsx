import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { NhostClient, NhostProvider } from "@nhost/react";
import { BrowserRouter } from "react-router-dom";

const nhost = new NhostClient({
  subdomain: "vvlemnvfvekuezlgevhi", // 🔥 put your nhost subdomain here
  region: "ap-south-1",       // 🔥 and your nhost region here
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <NhostProvider nhost={nhost}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </NhostProvider>
  </React.StrictMode>
);
