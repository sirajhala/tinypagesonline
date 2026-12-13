// The app's own mood faces (same drawing as lib/features/day/mood_face.dart).
export type Mood = "awful" | "bad" | "okay" | "good" | "great";

export const moods: { id: Mood; label: string; color: string }[] = [
  { id: "awful", label: "Awful", color: "#6E7F99" },
  { id: "bad", label: "Bad", color: "#8FA3A0" },
  { id: "okay", label: "Okay", color: "#C9B79C" },
  { id: "good", label: "Good", color: "#DB9A6B" },
  { id: "great", label: "Great", color: "#E6B740" },
];

const mouths: Record<Mood, string> = {
  awful: "M8 17.2Q12 13.2 16 17.2",
  bad: "M8.5 16.4Q12 14.4 15.5 16.4",
  okay: "M8.5 15.6L15.5 15.6",
  good: "M8.5 14.6Q12 17.2 15.5 14.6",
  great: "M7.6 13.6Q12 19.4 16.4 13.6Z",
};

const ink = "#3B2F2A";

export function MoodFace({
  mood,
  size = 40,
  selected = false,
  label,
}: {
  mood: Mood;
  size?: number;
  selected?: boolean;
  /** Accessible name; omit for decorative faces. */
  label?: string;
}) {
  const color = moods.find((m) => m.id === mood)!.color;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className="shrink-0"
    >
      <circle cx="12" cy="12" r={selected ? 10.4 : 11.5} fill={color} />
      {selected && (
        <circle cx="12" cy="12" r="10.4" fill="none" stroke="currentColor" strokeWidth="2.2" />
      )}
      <circle cx="9" cy="10.6" r="1.25" fill={ink} />
      <circle cx="15" cy="10.6" r="1.25" fill={ink} />
      {mood === "awful" && (
        <path d="M7.4 9L10 7.9M16.6 9L14 7.9" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
      )}
      <path
        d={mouths[mood]}
        stroke={ink}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={mood === "great" ? ink : "none"}
      />
    </svg>
  );
}
