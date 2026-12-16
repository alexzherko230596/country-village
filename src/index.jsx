import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import "./index.scss";
import Consent from './Consent';
import App from "./App";
import { Guide } from "./Guide";
import { page, setMetadata } from "./seo";
import { startAnalytics } from "./analytics";

const container = document.getElementById("root");
if (!document.querySelector('link[rel="canonical"]')) setMetadata();
const root = createRoot(container);
const content = page.heading ? <Guide page={page} /> : <App />;
const consent = process.env.REACT_APP_GA_ID || process.env.REACT_APP_METRIKA_ID;
flushSync(() => root.render(
    <React.StrictMode>
        {content}
        {consent && !window.__PRERENDER__ && <Consent />}
    </React.StrictMode>
));
if (!window.__PRERENDER__) {
    startAnalytics();
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
}
