"use client";

import { useState } from "react";
import { Phone } from "./phone";

const themes = [
  { id: "paper", name: "Paper", bg: "#F6F0E4", accent: "#C2643C" },
  { id: "sage", name: "Sage", bg: "#EEF2EA", accent: "#4F7A55" },
  { id: "rose", name: "Rose", bg: "#F8EEEC", accent: "#B04E5A" },
  { id: "sky", name: "Sky", bg: "#EDF2F7", accent: "#3D6C99" },
  { id: "lavender", name: "Lavender", bg: "#F3F0F7", accent: "#7457A3" },
  { id: "honey", name: "Honey", bg: "#F8F2E2", accent: "#92621A" },
  { id: "mint", name: "Mint", bg: "#ECF5F2", accent: "#2F7A6B" },
  { id: "night", name: "Night ink", bg: "#1E1A17", accent: "#E08A5E" },
] as const;

/** Pick a paper colour and see the real Today screen in it. */
export function ThemeShowcase() {
  const [current, setCurrent] = useState<(typeof themes)[number]["id"]>("sage");
  const theme = themes.find((t) => t.id === current)!;
  const src = current === "night" ? "/images/today-dark.webp" : `/images/theme-${current}.webp`;

  return (
    <div className="grid items-start gap-10 md:grid-cols-[1fr_300px]">
      <fieldset>
        <legend className="sr-only">Choose a paper colour</legend>
        <div className="grid grid-cols-4 gap-3 sm:gap-4">
          {themes.map((t) => (
            <label key={t.id} className="group cursor-pointer text-center">
              <input
                type="radio"
                name="theme"
                value={t.id}
                checked={current === t.id}
                onChange={() => setCurrent(t.id)}
                className="peer sr-only"
              />
              <span
                className="mx-auto flex aspect-square w-full max-w-[84px] flex-col justify-center gap-1.5 rounded-2xl p-3 ring-1 ring-ink/15 transition peer-checked:ring-[3px] peer-checked:ring-accent peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
                style={{ background: t.bg }}
                aria-hidden="true"
              >
                <span className="h-1.5 w-3/4 rounded-full" style={{ background: t.accent }} />
                <span className="h-1 w-full rounded-full opacity-40" style={{ background: t.id === "night" ? "#F1E8D9" : "#3B2F2A" }} />
                <span className="h-1 w-2/3 rounded-full opacity-25" style={{ background: t.id === "night" ? "#F1E8D9" : "#3B2F2A" }} />
              </span>
              <span className="mt-2 block text-sm text-ink-soft peer-checked:font-semibold peer-checked:text-ink">
                {t.name}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-6 text-ink-soft" aria-live="polite">
          Showing <span className="font-semibold text-ink">{theme.name}</span>.
          {current === "night"
            ? " Night ink turns on by itself when your phone is in dark mode."
            : " The widget on your home screen follows along."}
        </p>
      </fieldset>
      <Phone
        key={current}
        src={src}
        alt={`The Today screen in the ${theme.name} colour theme`}
        className="mx-auto w-[260px] md:w-full"
      />
    </div>
  );
}
