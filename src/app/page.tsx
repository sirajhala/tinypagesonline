import Image from "next/image";

import { MoodFace, moods } from "@/components/mood-face";
import { Phone } from "@/components/phone";
import { ThemeShowcase } from "@/components/theme-showcase";
import { WidgetPreview } from "@/components/widget-preview";

const contact = "digitalharisun@gmail.com";
const notifyHref = `mailto:${contact}?subject=${encodeURIComponent(
  "Tell me when Tiny Pages launches",
)}&body=${encodeURIComponent("Hi! Please let me know when Tiny Pages is on Google Play.")}`;

function Section({
  id,
  kicker,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  kicker?: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`px-6 py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-content">
        {kicker && <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">{kicker}</p>}
        <h2 id={id ? `${id}-title` : undefined} className="mt-2 max-w-2xl font-serif text-[28px] font-medium leading-tight md:text-[36px]">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-ink-soft">{intro}</p>}
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

/** Not a link yet: the app is in closed testing. */
function ComingSoon({ size = "lg" }: { size?: "lg" | "md" }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <span
        className={`inline-flex items-center gap-3 rounded-full border border-ink/20 bg-card ${
          size === "lg" ? "px-5 py-3" : "px-4 py-2.5"
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="text-accent">
          <path fill="currentColor" d="M4 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 4 3.5z" />
        </svg>
        <span className="leading-tight">
          <span className="block text-xs text-ink-soft">Coming soon to</span>
          <span className="block font-semibold">Google Play</span>
        </span>
      </span>
      <a href={notifyHref} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
        Email me when it launches
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-2.5 font-serif text-lg font-medium">
            <Image src="/images/icon-192.png" alt="" width={32} height={32} className="rounded-lg" />
            Tiny Pages
          </a>
          <nav aria-label="Main" className="flex items-center gap-1 text-[15px] sm:gap-2">
            <a href="#features" className="hidden rounded-full px-3 py-2 hover:bg-card sm:inline-block">Features</a>
            <a href="#privacy" className="hidden rounded-full px-3 py-2 hover:bg-card sm:inline-block">Privacy</a>
            <a href="#faq" className="hidden rounded-full px-3 py-2 hover:bg-card sm:inline-block">FAQ</a>
            <a href={notifyHref} className="ml-1 rounded-full bg-accent px-4 py-2 font-semibold text-on-accent hover:bg-accent/90">
              Get notified
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="px-6 pb-16 pt-12 md:pb-24 md:pt-20">
          <div className="mx-auto grid max-w-content items-center gap-12 md:grid-cols-[1fr_320px] lg:gap-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">A private micro journal for Android</p>
              <h1 className="mt-4 font-serif text-[38px] font-medium leading-[1.12] md:text-[56px] md:leading-[1.08]">
                One line a day. A year from now, you&apos;ll have your whole story.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-ink-soft md:text-xl">
                Write one line about today, tap how it felt, and get on with your day. It takes ten seconds,
                and the pages add up to something you&apos;ll love reading back.
              </p>
              <div className="mt-8">
                <ComingSoon />
              </div>
              <p className="mt-6 text-[15px] text-ink-soft">Free · No account · No ads · Your pages stay on your phone</p>
            </div>
            <div className="mx-auto w-[270px] md:w-full">
              {/* The app follows dark mode, so the screenshot does too. */}
              <Phone
                src="/images/today.webp"
                alt="The Tiny Pages Today screen: a daily question, one line written about the first snow of the year, a mood picker with five faces, a quick note and an 'On this day' memory."
                priority
                className="dark:hidden"
              />
              <Phone
                src="/images/today-dark.webp"
                alt="The Tiny Pages Today screen in dark mode: a daily question, one line written about the first snow of the year, a mood picker with five faces, a quick note and an 'On this day' memory."
                className="hidden dark:block"
              />
            </div>
          </div>
        </section>

        {/* How it works */}
        <Section kicker="How it works" title="Ten seconds a day is enough.">
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            <li>
              <p className="font-serif text-4xl text-accent">1</p>
              <h3 className="mt-2 font-serif text-xl font-medium">Write one line</h3>
              <p className="mt-2 text-ink-soft">No blank pages. A gentle question helps when you don&apos;t know where to start.</p>
              <p className="mt-5 border-b border-ink/15 pb-1 font-serif text-lg italic text-ink-soft">What made you smile today?</p>
              <p className="border-b border-ink/15 pb-1 pt-2 font-serif text-lg">Snow on the walk home.</p>
            </li>
            <li>
              <p className="font-serif text-4xl text-accent">2</p>
              <h3 className="mt-2 font-serif text-xl font-medium">Tap how it felt</h3>
              <p className="mt-2 text-ink-soft">Five little faces, from awful to great. One tap, and your calendar fills with colour.</p>
              <div className="mt-5 flex gap-3">
                {moods.map((m) => (
                  <MoodFace key={m.id} mood={m.id} size={40} selected={m.id === "great"} label={m.label} />
                ))}
              </div>
            </li>
            <li>
              <p className="font-serif text-4xl text-accent">3</p>
              <h3 className="mt-2 font-serif text-xl font-medium">Your past comes back</h3>
              <p className="mt-2 text-ink-soft">Read what you wrote on this day last month and last year.</p>
              <div className="mt-5 rounded-2xl bg-card p-4">
                <p className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="h-2.5 w-2.5 rounded-full bg-mood-great" aria-hidden="true" /> 1 year ago
                </p>
                <p className="mt-1 font-serif text-lg">Moved into the new flat. Boxes everywhere, very happy.</p>
              </div>
            </li>
          </ol>
        </Section>

        {/* Features */}
        <Section
          id="features"
          kicker="Features"
          title="Small on purpose, and better every day you use it."
          intro="Most apps feel the same on day 300 as on day 3. Tiny Pages gets better, because your own story keeps growing."
          className="bg-card/50"
        >
          <div className="space-y-20 md:space-y-28">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <h3 className="font-serif text-2xl font-medium">Write from your home screen</h3>
                <p className="mt-3 text-ink-soft">
                  Two widgets, wide and small, show today&apos;s question or your line. Tap a face to save your mood
                  without even opening the app.
                </p>
              </div>
              <WidgetPreview />
            </div>

            <div className="grid items-center gap-10 md:grid-cols-[1fr_280px] md:gap-16">
              <div className="md:order-1">
                <h3 className="font-serif text-2xl font-medium">Your year in lines</h3>
                <p className="mt-3 text-ink-soft">
                  Every day of your year on one scroll, one line each, with a dot for how it felt. And
                  &ldquo;On this day&rdquo; brings back what you wrote a month ago and a year ago.
                </p>
                <p className="mt-3 text-ink-soft">
                  Some days are hard to revisit, so you can hide any day from memories, or turn them off.
                </p>
              </div>
              <Phone
                src="/images/year.webp"
                alt="Year in lines: December's days listed one line each, with a coloured mood dot."
                className="mx-auto w-[250px] md:order-2 md:w-full"
              />
            </div>

            <div className="grid items-center gap-10 md:grid-cols-[280px_1fr] md:gap-16">
              <Phone
                src="/images/calendar.webp"
                alt="The calendar for December, each written day coloured by its mood."
                className="mx-auto w-[250px] md:w-full"
              />
              <div>
                <h3 className="font-serif text-2xl font-medium">A month of moods at a glance</h3>
                <p className="mt-3 text-ink-soft">
                  The calendar colours each day by how it felt. Tap any day to read it, or fill in one you missed.
                  Search finds anything you&apos;ve ever written.
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-medium">And the little things that keep it going</h3>
              <dl className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className="font-semibold">365 daily questions</dt>
                  <dd className="mt-1 text-ink-soft">A new one every day of the year. Shuffle if it doesn&apos;t fit.</dd>
                </div>
                <div>
                  <dt className="font-semibold">A reminder that knows when to be quiet</dt>
                  <dd className="mt-1 text-ink-soft">Once a day at your time, and skipped when you&apos;ve already written.</dd>
                </div>
                <div>
                  <dt className="font-semibold">No streak guilt</dt>
                  <dd className="mt-1 text-ink-soft">&ldquo;5 of the last 7 days&rdquo; instead of a streak that resets to zero.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Quick notes</dt>
                  <dd className="mt-1 text-ink-soft">One main line a day, plus small notes for anything else worth keeping.</dd>
                </div>
                <div>
                  <dt className="font-semibold">A PDF book of your pages</dt>
                  <dd className="mt-1 text-ink-soft">Export a printable book, plain text, or a full backup file whenever you like.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Works offline</dt>
                  <dd className="mt-1 text-ink-soft">No internet needed, ever, except for optional Google Drive backup.</dd>
                </div>
              </dl>
            </div>
          </div>
        </Section>

        {/* Themes */}
        <Section
          id="themes"
          kicker="Make it yours"
          title="Seven paper colours, and night ink for the evenings."
          intro="Pick the paper that feels like yours. Try them here."
        >
          <ThemeShowcase />
        </Section>

        {/* Privacy */}
        <Section
          id="privacy"
          kicker="Private by design"
          title="Your journal is yours. Nobody else reads it, including us."
          className="bg-card/50"
        >
          <div className="grid items-center gap-12 md:grid-cols-[1fr_260px] md:gap-16">
            <ul className="space-y-6">
              <li>
                <p className="font-semibold">Everything stays on your phone</p>
                <p className="mt-1 text-ink-soft">Your pages are stored on your device. There&apos;s no Tiny Pages server to send them to.</p>
              </li>
              <li>
                <p className="font-semibold">No account, no ads, no tracking</p>
                <p className="mt-1 text-ink-soft">No sign-up, no analytics, no advertising code. Not even a crash report leaves your phone unless you choose to share it.</p>
              </li>
              <li>
                <p className="font-semibold">Lock it with a PIN or your fingerprint</p>
                <p className="mt-1 text-ink-soft">Your PIN is stored scrambled in your phone&apos;s secure storage, never as plain text.</p>
              </li>
              <li>
                <p className="font-semibold">Back up to your own Google Drive</p>
                <p className="mt-1 text-ink-soft">Optional daily backup to a private folder in your Drive that only Tiny Pages can see.</p>
              </li>
              <li>
                <a href="/privacy" className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
                  Read the full privacy policy
                </a>
              </li>
            </ul>
            <Phone
              src="/images/lock.webp"
              alt="The Tiny Pages lock screen asking for a 4-digit PIN."
              className="mx-auto w-[240px] md:w-full"
            />
          </div>
        </Section>

        {/* FAQ */}
        <Section id="faq" kicker="Questions" title="Good to know">
          <div className="max-w-3xl space-y-3">
            {[
              ["Is Tiny Pages free?", "Yes. There's no subscription, no ads and nothing to unlock."],
              [
                "When can I download it?",
                "Tiny Pages is in testing on Google Play right now. Use “Email me when it launches” and you'll hear the day it's available.",
              ],
              ["Is there an iPhone version?", "Not yet. Tiny Pages is coming to Android first."],
              [
                "Where is my journal stored?",
                "On your phone only. If you turn on Google Drive backup, a copy is saved in a private app folder in your own Drive.",
              ],
              [
                "What if I miss a day?",
                "Nothing breaks. There's no streak to lose, and you can fill in any past day from the calendar.",
              ],
              [
                "Can I take my pages with me?",
                "Any time: export a PDF book, plain text, or a backup file you can import again on a new phone.",
              ],
              [
                "What if I forget my PIN?",
                "Because nothing leaves your phone, the PIN can't be reset remotely. Turn on Google Drive backup so you can always restore your pages.",
              ],
            ].map(([q, a]) => (
              <details key={q} className="group rounded-2xl bg-card px-5 py-4 open:pb-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden="true" className="text-2xl leading-none text-accent transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-ink-soft">{a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* Closing */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-content text-center">
            <div className="flex justify-center gap-2" aria-hidden="true">
              {moods.map((m) => (
                <MoodFace key={m.id} mood={m.id} size={32} />
              ))}
            </div>
            <h2 className="mx-auto mt-6 max-w-xl font-serif text-[30px] font-medium leading-tight md:text-[40px]">
              Your first page is waiting.
            </h2>
            <div className="mt-8 flex justify-center">
              <ComingSoon />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 px-6 py-10">
        <div className="mx-auto flex max-w-content flex-col gap-6 text-[15px] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5">
            <Image src="/images/icon-192.png" alt="" width={24} height={24} className="rounded-md" />
            Tiny Pages, for people who want to remember their days.
          </p>
          <nav aria-label="Footer" className="flex gap-6">
            <a href="/privacy" className="hover:text-ink hover:underline">Privacy policy</a>
            <a href={`mailto:${contact}`} className="hover:text-ink hover:underline">Contact</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
