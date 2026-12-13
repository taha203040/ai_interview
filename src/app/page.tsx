"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  GraduationCap,
  Lightbulb,
  Mic,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Show } from "@clerk/nextjs";
import { Highlighter } from "@/components/ui/highlighter";
// TODO: point this at your real "create interview" route.
const NEW_INTERVIEW_HREF = "/interview/new";

// ==========================================
// Shared styles
// ==========================================

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-violet-700 dark:focus-visible:outline-amber-300";

const STICKER =
  "border-2 border-slate-900 shadow-[5px_5px_0_0_#0f172a] dark:border-slate-200 dark:shadow-[5px_5px_0_0_#e2e8f0]";

const PRESS =
  "motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0.5";

const PRIMARY_BUTTON = `inline-flex min-h-12 items-center gap-2 rounded-full bg-violet-700 px-7 font-bold text-white ${STICKER} ${PRESS} ${FOCUS}`;

// ==========================================
// Landing Page Data
// ==========================================

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
  color: string;
}

const FEATURES: Feature[] = [
  {
    icon: Mic,
    title: "Say it out loud",
    text: "Answer by voice, like in a real interview. No typing needed.",
    color: "bg-amber-300",
  },
  {
    icon: PenTool,
    title: "Sketch your idea",
    text: "Draw your system design while you talk it through.",
    color: "bg-sky-300",
  },
  {
    icon: ClipboardCheck,
    title: "Learn from feedback",
    text: "See how you did and what to improve next.",
    color: "bg-emerald-300",
  },
];

const STEPS = [
  { title: "Start", text: "Create a new interview." },
  { title: "Answer", text: "Speak and draw your design." },
  { title: "Review", text: "Read your assessment." },
];

interface Choice {
  label: string;
  correct: boolean;
  feedback: string;
}

const WARM_UP: Choice[] = [
  {
    label: "Add a cache for popular links",
    correct: true,
    feedback:
      "Nice! Links are read far more often than they change, so a cache takes load off the database. Next, think about eviction.",
  },
  {
    label: "Make the short codes longer",
    correct: false,
    feedback:
      "Longer codes give you more unique links, but they don't make reads cheaper. Try another.",
  },
  {
    label: "Write every click to the main database",
    correct: false,
    feedback:
      "That adds write load to the busiest path. Think about how to avoid hitting the database. Try another.",
  },
];

const FAQ = [
  {
    q: "What kind of interviews can I practice?",
    a: "Technical interviews, with a focus on system design questions you answer by talking and drawing.",
  },
  {
    q: "Do I need to type my answers?",
    a: "No. You speak your answers out loud, just like in a real interview.",
  },
  {
    q: "What does the assessment include?",
    a: "Feedback on how you did and concrete points on what to improve next time.",
  },
];

// ==========================================
// Warm-up quiz
// ==========================================

function WarmUp() {
  const [picked, setPicked] = useState<Choice | null>(null);

  return (
    <div className={`rounded-3xl bg-white p-6 dark:bg-slate-900 ${STICKER}`}>
      <p className="flex items-center gap-2 text-sm font-bold text-violet-800 dark:text-violet-300">
        <Lightbulb aria-hidden="true" className="size-5" />
        30-second warm-up
      </p>
      <h2 id="warm-up-question" className="mt-3 text-lg font-bold">
        Your URL shortener is slow because of heavy reads. What do you try first?
      </h2>

      <div
        role="group"
        aria-labelledby="warm-up-question"
        className="mt-4 flex flex-col gap-3"
      >
        {WARM_UP.map((choice) => {
          const selected = picked?.label === choice.label;
          const tone = !selected
            ? "border-slate-500 hover:bg-violet-50 dark:hover:bg-slate-800"
            : choice.correct
              ? "border-emerald-700 bg-emerald-100 dark:bg-emerald-950"
              : "border-orange-700 bg-orange-100 dark:bg-orange-950";

          return (
            <button
              key={choice.label}
              type="button"
              aria-pressed={selected}
              onClick={() => setPicked(choice)}
              className={`min-h-12 rounded-xl border-2 px-4 py-2 text-left text-sm font-medium ${tone} ${FOCUS}`}
            >
              {choice.label}
              {/* Text marker, so the result does not rely on color alone */}
              {selected && (
                <span className="ml-2 font-bold">
                  {choice.correct ? "✓ Correct" : "✗ Not yet"}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p role="status" className="mt-4 min-h-16 text-sm">
        {picked?.feedback ?? "Pick an answer to get instant feedback."}
      </p>
    </div>
  );
}

// ==========================================
// Main Page Component
// ==========================================

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col bg-amber-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:text-slate-900 ${FOCUS}`}
      >
        Skip to content
      </a>

      <main
        id="main"
        className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-24 px-6 py-16"
      >
        {/* Hero */}
        <section className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p
              className={`mb-6 inline-flex -rotate-2 items-center gap-2 rounded-full bg-amber-300 px-4 py-1.5 text-sm font-bold text-slate-900 ${STICKER}`}
            >
              <GraduationCap aria-hidden="true" className="size-4" />
              Voice + diagrams, assessed by AI
            </p>

            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Practice your{" "}technical
              <Highlighter padding={5} action="underline" color="#FF9800">
                 interview
              </Highlighter>{" "}
              with AI
            </h1>

            <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              Talk through real problems, sketch your design, and find out{" "}
              <Highlighter action="highlight" color="#87CEFA">
                <span className="text-slate-900">exactly what to improve</span>
              </Highlighter>
              .
            </p>
            {/*<h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Practice your technical interview with AI
            </h1>

            <p className="mt-4 max-w-md text-lg text-slate-700 dark:text-slate-300">
              Talk through real problems, sketch your design, and find out
              exactly what to improve.
            </p>*/}

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={NEW_INTERVIEW_HREF} className={PRIMARY_BUTTON}>
                New interview
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="#how"
                className={`inline-flex min-h-12 items-center rounded-full bg-white px-7 font-bold dark:bg-slate-900 ${STICKER} ${PRESS} ${FOCUS}`}
              >
                How it works
              </Link>
              <Show when="signed-in">
                <Link
                  href="/interviews"
                  className={`inline-flex min-h-12 items-center rounded-full bg-sky-300 px-7 font-bold text-slate-900 ${STICKER} ${PRESS} ${FOCUS}`}
                >
                  My interviews
                </Link>
              </Show>
            </div>
          </div>

          <WarmUp />
        </section>

        {/* Features */}
        <section aria-labelledby="features-title">
          <h2
            id="features-title"
            className="mb-8 text-center text-3xl font-extrabold"
          >
            Your practice toolkit
          </h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text, color }) => (
              <li
                key={title}
                className={`rounded-2xl bg-white p-6 dark:bg-slate-900 ${STICKER}`}
              >
                <span
                  className={`mb-4 inline-flex size-12 -rotate-3 items-center justify-center rounded-xl border-2 border-slate-900 text-slate-900 ${color}`}
                >
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-slate-700 dark:text-slate-300">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* How it works */}
        <section id="how" aria-labelledby="how-title" className="scroll-mt-8">
          <h2 id="how-title" className="mb-8 text-center text-3xl font-extrabold">
            Three steps to level up
          </h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border-2 border-dashed border-slate-500 p-6 text-center"
              >
                <span
                  aria-hidden="true"
                  className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-violet-700 text-lg font-extrabold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mx-auto w-full max-w-2xl">
          <h2 id="faq-title" className="mb-6 text-center text-3xl font-extrabold">
            Good questions
          </h2>
          <Accordion
            className={`rounded-2xl bg-white px-6 dark:bg-slate-900 ${STICKER}`}
          >
            {FAQ.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="min-h-12 text-base font-bold">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-base text-slate-700 dark:text-slate-300">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Call to action */}
        <section
          aria-labelledby="cta-title"
          className={`rounded-3xl bg-amber-300 px-6 py-14 text-center text-slate-900 ${STICKER}`}
        >
          <h2 id="cta-title" className="text-3xl font-extrabold md:text-4xl">
            Ready for your next interview?
          </h2>
          <p className="mx-auto mt-3 max-w-md">
            Start a practice session and get feedback right after.
          </p>
          <Link href={NEW_INTERVIEW_HREF} className={`mt-8 ${PRIMARY_BUTTON}`}>
            Start practicing
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-slate-900 px-6 py-4 dark:border-slate-200">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} AI Interview</p>
          <nav aria-label="Footer" className="flex gap-2">
            <Link
              href="#how"
              className={`inline-flex min-h-11 items-center rounded px-3 underline-offset-4 hover:underline ${FOCUS}`}
            >
              How it works
            </Link>
            <Link
              href={NEW_INTERVIEW_HREF}
              className={`inline-flex min-h-11 items-center rounded px-3 underline-offset-4 hover:underline ${FOCUS}`}
            >
              Get started
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
