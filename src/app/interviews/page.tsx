// import Link from "next/link";
// import { auth } from "@clerk/nextjs/server";
// import { SupabaseInterviewRepository } from "@/lib/adapters/repository/supabase-interview-repository";
// import { Badge } from "@/components/ui/badge";
// export default async function InterviewsPage() {
//   const { userId, redirectToSignIn } = await auth();
//   if (!userId) return redirectToSignIn();

//   const repository = new SupabaseInterviewRepository();
//   const interviews = await repository.listByUser(userId);

//   return (
//     <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Interviews</h1>
//         <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
//           {interviews.length} interview{interviews.length === 1 ? "" : "s"}
//         </p>
//       </div>

//       {interviews.length === 0 ? (
//         <div className="rounded-xl border border-black/[.08] p-6 text-sm text-zinc-500 dark:border-white/[.08]">
//           No interviews yet.{" "}
//           <Link href="/interview/new" className="font-medium underline">
//             Start one
//           </Link>
//           .
//         </div>
//       ) : (
//         <ul className="flex flex-col gap-3">
//           {interviews.map((interview) => (
//             <li
//               key={interview.id}
//               className="flex items-center justify-between gap-4 rounded-xl border border-black/[.08] p-4 dark:border-white/[.08]"
//             >
//               <div className="min-w-0">
//                 <p className="font-medium">{interview.role}</p>
//                 <p className="truncate text-sm text-zinc-600 dark:text-zinc-400">
//                   {interview.topic}
//                   {interview.skills && interview.skills.length > 0 && (
//                     <span className="text-zinc-400">
//                       {" "}
//                       · {interview.skills.join(", ")}
//                     </span>
//                   )}
//                 </p>
//                 <p className="mt-1 text-xs text-zinc-400">
//                   {new Date(interview.created_at).toLocaleString()} ·{" "}
//                   <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
//                     {interview.status}
//                   </Badge>
//                 </p>
//               </div>
//               <Link
//                 href={`/interviews/${interview.id}`}
//                 className="shrink-0 rounded-full border border-black/[.12] px-4 py-2 text-sm font-medium transition-colors hover:bg-black/[.04] dark:border-white/[.15] dark:hover:bg-white/[.06]"
//               >
//                 See more
//               </Link>
//             </li>
//           ))}
//         </ul>
//       )}
//     </main>
//   );
// }
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { SupabaseInterviewRepository } from "@/lib/adapters/repository/supabase-interview-repository";
import { Badge } from "@/components/ui/badge";

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-violet-700 dark:focus-visible:outline-amber-300";

const STICKER =
  "border-2 border-slate-900 shadow-[5px_5px_0_0_#0f172a] dark:border-slate-200 dark:shadow-[5px_5px_0_0_#e2e8f0]";

const BUTTON = `inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 px-5 text-sm font-bold motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 dark:border-slate-200 ${FOCUS}`;

export default async function InterviewsPage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) return redirectToSignIn();

  const repository = new SupabaseInterviewRepository();
  const interviews = await repository.listByUser(userId);

  return (
    <div className="flex-1 bg-amber-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold md:text-4xl">Your interviews</h1>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              {interviews.length} interview{interviews.length === 1 ? "" : "s"}
            </p>
          </div>
          {interviews.length > 0 && (
            <Link href="/interview/new" className={`${BUTTON} bg-violet-700 text-white`}>
              New interview
            </Link>
          )}
        </div>

        {interviews.length === 0 ? (
          <div className={`rounded-3xl bg-white p-8 text-center dark:bg-slate-900 ${STICKER}`}>
            <p className="mb-5 text-lg font-bold">No interviews yet.</p>
            <Link href="/interview/new" className={`${BUTTON} bg-violet-700 text-white`}>
              Start your first interview
            </Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-5">
            {interviews.map((interview) => (
              <li
                key={interview.id}
                className={`flex flex-col gap-4 rounded-2xl bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:bg-slate-900 ${STICKER}`}
              >
                <div className="min-w-0">
                  <h2 className="text-lg font-bold">{interview.role}</h2>
                  <p className="break-words text-slate-700 dark:text-slate-300">
                    {interview.topic}
                  </p>
                  {interview.skills && interview.skills.length > 0 && (
                    <ul aria-label="Skills" className="mt-2 flex flex-wrap gap-2">
                      {interview.skills.map((skill, i) => (
                        <li
                          key={`${skill}-${i}`}
                          className="rounded-full bg-sky-200 px-3 py-0.5 text-sm font-medium text-slate-900"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <Badge className="border-2 border-slate-900 bg-amber-300 font-bold text-slate-900">
                      {interview.status}
                    </Badge>
                    <span>{new Date(interview.created_at).toLocaleString()}</span>
                  </div>
                </div>
                <Link
                  href={`/interviews/${interview.id}`}
                  className={`${BUTTON} hover:bg-amber-200 dark:hover:bg-slate-800`}
                >
                  See more
                  <span className="sr-only"> about {interview.role}: {interview.topic}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
