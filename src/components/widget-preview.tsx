import { MoodFace, moods } from "./mood-face";

/**
 * An illustration of the two home-screen widgets, drawn with the app's own
 * colours and mood faces (the real widgets are native Android views).
 */
export function WidgetPreview() {
  return (
    <div
      role="img"
      aria-label="The two Tiny Pages home-screen widgets: a wide one with today's date, the day's question and five mood faces, and a small square one with the same."
      className="flex flex-wrap items-end gap-4"
    >
      <div className="w-[300px] max-w-full rounded-3xl bg-[#EDE4D3] p-5 text-[#3B2F2A] shadow-phone dark:bg-[#2A2420] dark:text-[#F1E8D9]">
        <p className="text-sm font-medium text-[#B85A33] dark:text-[#E08A5E]">Saturday 12 December</p>
        <p className="mt-2 min-h-[3.5rem] font-serif text-lg italic text-[#6E5F55] dark:text-[#B3A595]">
          What made you smile today?
        </p>
        <div className="mt-3 flex justify-between">
          {moods.map((m) => (
            <MoodFace key={m.id} mood={m.id} size={34} selected={m.id === "good"} />
          ))}
        </div>
      </div>
      <div className="w-[150px] rounded-3xl bg-[#EDE4D3] p-3.5 text-[#3B2F2A] shadow-phone dark:bg-[#2A2420] dark:text-[#F1E8D9]">
        <p className="text-xs font-medium text-[#B85A33] dark:text-[#E08A5E]">Sat 12 Dec</p>
        <p className="mt-1.5 min-h-[3.75rem] font-serif text-[15px] leading-snug">
          Lights on the river after dinner.
        </p>
        <div className="mt-2 flex justify-between">
          {moods.map((m) => (
            <MoodFace key={m.id} mood={m.id} size={22} selected={m.id === "great"} />
          ))}
        </div>
      </div>
    </div>
  );
}
