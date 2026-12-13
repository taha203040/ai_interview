import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import {
  ArrowLeft,
  Check,
  CircleX,
  ClipboardList,
} from "lucide-react";
import { SupabaseInterviewRepository } from "@/lib/adapters/repository/supabase-interview-repository";
import { SupabaseStorage } from "@/lib/adapters/storage/supabase-storage";
import type { InterviewData } from "@/lib/adapters/ai/interview-analyzer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
type Assessment = {
  score: number;
  keyStrengths: string[];
  keyWeaknesses: string[];
  summary: string;
};
export default async function InterviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) return redirectToSignIn();

  const { id } = await params;

  const repository = new SupabaseInterviewRepository();
  const interview = await repository.getById(id, userId);
  if (!interview) notFound();
  let assessment: Assessment | null = null;
  let data: InterviewData | null = null;

  if (interview.data_path) {
    const storage = new SupabaseStorage();

    const assessmentJson = await storage.loadAssessment(interview.data_path);

    assessment =
      typeof assessmentJson === "string"
        ? JSON.parse(assessmentJson)
        : assessmentJson;

    data = await storage.loadData(interview.data_path);
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-12">
      <div>
        <Link
          href="/interviews"
          className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-slate-700 underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-violet-700 dark:text-slate-300 dark:focus-visible:outline-amber-300"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to interviews
        </Link>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-slate-100 md:text-4xl">
          {interview.role}
        </h1>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          {interview.topic}
          {interview.skills && interview.skills.length > 0 && (
            <span className="text-slate-400">
              {" "}
              · {interview.skills.join(", ")}
            </span>
          )}
        </p>
        <p className="mt-2 text-xs text-slate-400">
          {new Date(interview.created_at).toLocaleString()} · {interview.status}
        </p>
      </div>

      {assessment && (
        <Card className="mt-6 rounded-3xl border-2 border-slate-900 bg-white shadow-[5px_5px_0_#0f172a] dark:border-slate-200 dark:bg-slate-900 dark:shadow-[5px_5px_0_#e2e8f0]">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Assessment
            </CardTitle>
            <CardDescription className="text-slate-700 dark:text-slate-300">
              Technical interview evaluation
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Score */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="relative flex size-28 items-center justify-center">
                <svg
                  className="absolute size-28 -rotate-90"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-200 dark:text-slate-700"
                  />

                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${assessment.score * 26.4} 264`}
                    className="text-violet-700 dark:text-amber-300"
                  />
                </svg>

                <div className="text-center">
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                    {assessment.score}
                  </div>
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    / 10
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Overall Score
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Based on your technical interview performance.
                </p>
              </div>
            </div>

            {/* Strengths / Weaknesses */}
            <div className="grid gap-4 md:grid-cols-2">
              {/* Strengths */}
              <Card className="rounded-2xl border-2 border-emerald-700 bg-emerald-100 shadow-[5px_5px_0_#0f172a] dark:border-emerald-600 dark:bg-emerald-950 dark:shadow-[5px_5px_0_#e2e8f0]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-bold text-emerald-700 dark:text-emerald-300">
                    <span className="flex size-8 items-center justify-center rounded-full bg-emerald-300 text-slate-900">
                      <Check className="size-4" aria-hidden="true" />
                    </span>
                    Key Strengths
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-2">
                    {assessment.keyStrengths.map(
                      (strength: string, index: number) => (
                        <li
                          key={index}
                          className="rounded-xl border-2 border-emerald-700 bg-white p-3 text-sm text-slate-900 dark:border-emerald-600 dark:bg-slate-900 dark:text-slate-100"
                        >
                          {strength}
                        </li>
                      )
                    )}
                  </ul>
                </CardContent>
              </Card>

              {/* Weaknesses */}
              <Card className="rounded-2xl border-2 border-orange-700 bg-orange-100 shadow-[5px_5px_0_#0f172a] dark:border-orange-600 dark:bg-orange-950 dark:shadow-[5px_5px_0_#e2e8f0]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-bold text-orange-700 dark:text-orange-300">
                    <span className="flex size-8 items-center justify-center rounded-full bg-orange-300 text-slate-900">
                      <CircleX className="size-4" aria-hidden="true" />
                    </span>
                    Key Weaknesses
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-2">
                    {assessment.keyWeaknesses.map(
                      (weakness: string, index: number) => (
                        <li
                          key={index}
                          className="rounded-xl border-2 border-orange-700 bg-white p-3 text-sm text-slate-900 dark:border-orange-600 dark:bg-slate-900 dark:text-slate-100"
                        >
                          {weakness}
                        </li>
                      )
                    )}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Summary */}
            <Card className="rounded-3xl border-2 border-slate-900 bg-sky-200 shadow-[5px_5px_0_#0f172a] dark:border-slate-200 dark:bg-slate-900 dark:shadow-[5px_5px_0_#e2e8f0]">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Summary
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-base leading-6 text-slate-700 dark:text-slate-300">
                  {assessment.summary}
                </p>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}

      {data && (
        <section className="rounded-3xl border-2 border-slate-900 bg-white p-4 shadow-[5px_5px_0_#0f172a] dark:border-slate-200 dark:bg-slate-900 dark:shadow-[5px_5px_0_#e2e8f0]">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Transcript
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-base text-slate-700 dark:text-slate-300">
            {data.transcript}
          </p>

          {data.diagram != null && (
            <>
              <h2 className="mt-6 text-lg font-bold text-slate-900 dark:text-slate-100">
                Whiteboard diagram
              </h2>
              <pre className="mt-2 overflow-x-auto rounded-xl border-2 border-slate-900 bg-slate-100 p-3 text-xs text-slate-900 dark:border-slate-200 dark:bg-slate-950 dark:text-slate-100">
                {JSON.stringify(data.diagram, null, 2)}
              </pre>
            </>
          )}
        </section>
      )}

      {!assessment && !data && (
        <p className="inline-flex items-center gap-2 rounded-full bg-sky-200 px-4 py-2 text-sm font-semibold text-slate-900">
          <ClipboardList className="size-4" aria-hidden="true" />
          No saved content found for this interview.
        </p>
      )}
    </main>
  );
}
