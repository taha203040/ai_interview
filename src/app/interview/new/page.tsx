// import { auth } from "@clerk/nextjs/server";
// import { NewInterviewForm } from "@/components/interview/NewInterviewForm";

// export default async function NewInterviewPage() {
//   await auth.protect();

//   return (
//     <main className="mx-auto flex w-full max-w-xl flex-col gap-6 p-6">
//       <div>
//         <h1 className="text-2xl font-semibold">New interview</h1>
//         <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
//           Set the role, topic, and skills to seed the AI interviewer.
//         </p>
//       </div>
//       <NewInterviewForm />
//     </main>
//   );
// }
import { auth } from "@clerk/nextjs/server";
import { NewInterviewForm } from "@/components/interview/NewInterviewForm";

export default async function NewInterviewPage() {
  await auth.protect();

  return (
    <div className="flex-1 bg-amber-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-6 py-12">
        <div>
          <h1 className="text-3xl font-extrabold md:text-4xl">
            Set up your interview
          </h1>
          <p className="mt-2 text-lg text-slate-700 dark:text-slate-300">
            Tell your AI interviewer what you want to practice.
          </p>
        </div>
        <NewInterviewForm />
      </main>
    </div>
  );
}
