import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { dictionaries, pickLanguage } from "./i18n";

const language = pickLanguage(navigator.language);
const t = dictionaries[language];
const ciProbe = "temporary lint error";

document.documentElement.lang = language;
document.title = t.pageTitle;

const root = document.getElementById("root");
if (!root) {
  throw new Error("Missing #root element in index.html");
}

createRoot(root).render(
  <StrictMode>
    <App t={t} />
  </StrictMode>,
);
