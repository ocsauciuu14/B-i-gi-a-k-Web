import React from "react";
import { createRoot } from "react-dom/client";
import UngDung from "./UngDung";

const el = document.getElementById("root");
if (!el) throw new Error("Missing #root");

createRoot(el).render(
  <React.StrictMode>
    <UngDung />
  </React.StrictMode>
);
