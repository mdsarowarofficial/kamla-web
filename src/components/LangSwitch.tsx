"use client";

import { useLang, type Lang } from "@/lib/i18n";

const options: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "bn", label: "বাংলা" },
];

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang" role="group" aria-label="Language / ভাষা">
      {options.map((o) => (
        <button key={o.id} type="button" lang={o.id} aria-pressed={lang === o.id} onClick={() => setLang(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
