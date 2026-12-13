// "use client";

// import { useState, type FormEvent } from "react";
// import { useRouter } from "next/navigation";

// export function NewInterviewForm() {
//   const router = useRouter();
//   const [role, setRole] = useState("");
//   const [topic, setTopic] = useState("");
//   const [skills, setSkills] = useState("");

//   const submit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const params = new URLSearchParams({ role, topic, skills });
//     router.push(`/interview/session?${params.toString()}`);
//   };

//   const inputClass =
//     "h-10 w-full rounded-md border border-black/[.12] px-3 text-sm outline-none dark:border-white/[.15]";

//   return (
//     <form onSubmit={submit} className="flex flex-col gap-4">
//       <label className="flex flex-col gap-1 text-sm">
//         <span className="font-medium">Role</span>
//         <input
//           value={role}
//           onChange={(e) => setRole(e.target.value)}
//           placeholder="e.g. Backend Engineer"
//           className={inputClass}
//         />
//       </label>

//       <label className="flex flex-col gap-1 text-sm">
//         <span className="font-medium">Topic</span>
//         <input
//           value={topic}
//           onChange={(e) => setTopic(e.target.value)}
//           placeholder="e.g. Distributed systems design"
//           className={inputClass}
//         />
//       </label>

//       <label className="flex flex-col gap-1 text-sm">
//         <span className="font-medium">Skills (comma-separated)</span>
//         <input
//           value={skills}
//           onChange={(e) => setSkills(e.target.value)}
//           placeholder="e.g. Node.js, PostgreSQL, system design"
//           className={inputClass}
//         />
//       </label>

//       <button
//         type="submit"
//         className="mt-2 h-11 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-80"
//       >
//         Start interview
//       </button>
//     </form>
//   );
// }
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-violet-700 dark:focus-visible:outline-amber-300";

const STICKER =
  "border-2 border-slate-900 shadow-[5px_5px_0_0_#0f172a] dark:border-slate-200 dark:shadow-[5px_5px_0_0_#e2e8f0]";

const INPUT = `min-h-12 w-full rounded-xl border-2 border-slate-500 bg-white px-4 text-base placeholder:text-slate-500 dark:bg-slate-950 dark:placeholder:text-slate-400 ${FOCUS}`;

interface Field {
  name: "role" | "topic" | "skills";
  label: string;
  placeholder: string;
  required: boolean;
}

const FIELDS: Field[] = [
  { name: "role", label: "Which role are you practicing for?", placeholder: "Backend Engineer", required: true },
  { name: "topic", label: "What should we talk about?", placeholder: "Distributed systems design", required: true },
  { name: "skills", label: "Skills to test (optional, separate with commas)", placeholder: "Node.js, PostgreSQL, caching", required: false },
];

export function NewInterviewForm() {
  const router = useRouter();
  const [values, setValues] = useState<Record<Field["name"], string>>({
    role: "",
    topic: "",
    skills: "",
  });

  const skills = values.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams({
      role: values.role.trim(),
      topic: values.topic.trim(),
      skills: skills.join(", "),
    });
    router.push(`/interview/session?${params.toString()}`);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-8">
      <div className={`flex flex-col gap-5 rounded-3xl bg-white p-6 dark:bg-slate-900 ${STICKER}`}>
        {FIELDS.map((field) => (
          <label key={field.name} className="flex flex-col gap-2 font-bold">
            {field.label}
            <input
              name={field.name}
              value={values[field.name]}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
              }
              placeholder={field.placeholder}
              required={field.required}
              pattern={field.required ? ".*\\S.*" : undefined}
              className={`${INPUT} font-normal`}
            />
          </label>
        ))}
      </div>

      {/* Live preview: a speech bubble from the interviewer */}
      <div className="flex items-start gap-3">
        <span className="flex size-12 shrink-0 -rotate-6 items-center justify-center rounded-full border-2 border-slate-900 bg-amber-300 text-slate-900">
          <MessageCircle aria-hidden="true" className="size-6" />
        </span>
        <div className="min-w-0 flex-1 break-words rounded-2xl rounded-tl-none border-2 border-slate-900 bg-sky-200 p-4 text-slate-900">
          <p>
            Hi! Today we&apos;ll talk about{" "}
            <strong>{values.topic.trim() || "a topic you choose"}</strong> for a{" "}
            <strong>{values.role.trim() || "role you choose"}</strong> position.
          </p>
          {skills.length > 0 && (
            <ul aria-label="Skills to test" className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <li key={`${skill}-${i}`} className="rounded-full border-2 border-slate-900 bg-white px-3 py-0.5 text-sm font-bold">
                  {skill}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <button
        type="submit"
        className={`min-h-12 cursor-pointer rounded-full bg-violet-700 px-7 font-bold text-white motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 ${STICKER} ${FOCUS}`}
      >
        Start interview
      </button>
    </form>
  );
}
