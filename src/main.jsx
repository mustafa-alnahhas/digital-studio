import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
// Load only shared/base styles here; component styles are imported per component
import "./styles/base.scss";
import "./styles/utilities.scss";

const rootEl = document.getElementById("root");
createRoot(rootEl).render(<App />);