import type { Dictionary } from "./i18n";

interface AppProps {
  t: Dictionary;
}

export function App({ t }: AppProps) {
  return (
    <main>
      <h1>{t.heading}</h1>
      <p>{t.underConstruction}</p>
    </main>
  );
}
