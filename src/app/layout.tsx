// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import {
//   ClerkProvider,
//   SignInButton,
//   SignUpButton,
//   Show,
//   UserButton,
// } from "@clerk/nextjs";
// import "./globals.css";
// import Link from "next/link";
// import { ThemeProvider } from "@/components/ui/theme-provider";

// import { ModeToggle } from "@/components/ui/toggle";
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "AI Interview",
//   description:
//     "AI-powered technical interview with voice, diagrams, and assessment.",
// };

// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html
//       lang="en"
//       className={`
//       ${geistSans.variable}
//       ${geistMono.variable} h-full antialiased`}
//       suppressHydrationWarning
//     >
//       <body className="min-h-full flex flex-col">
//         <ThemeProvider
//           attribute="class"
//           defaultTheme="system"
//           enableSystem
//           // disableTransitionOnChange
//         >
//           {" "}
//           <ClerkProvider>
//             <header className="flex items-center justify-between border-b border-black/[.08] px-6 py-3 dark:border-white/[.08]">
//               <Link href="/">
//                 {" "}
//                 <h1 className="text-2xl font-semibold">AI Interview</h1>
//               </Link>{" "}

//               <div className="flex items-center gap-2">
//                 <ModeToggle />

//                 <Show when="signed-out">
//                   <SignInButton>
//                     <button className="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">
//                       Sign in
//                     </button>
//                   </SignInButton>

//                   <SignUpButton>
//                     <button className="cursor-pointer rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md">
//                       Get started
//                     </button>
//                   </SignUpButton>
//                 </Show>

//                 <Show when="signed-in">
//                   <UserButton />
//                 </Show>
//               </div>

//               {/* <div className="flex items-center gap-3">
//                 <ModeToggle />
//                 <Show when="signed-out" >
//                   <SignInButton  />
//                   <SignUpButton />
//                 </Show>
//                 <Show when="signed-in">
//                   <UserButton />
//                 </Show>
//               </div> */}
//             </header>
//             {children}
//           </ClerkProvider>
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  Show,
  UserButton,
} from "@clerk/nextjs";
import { GraduationCap } from "lucide-react";
import "./globals.css";
import Link from "next/link";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { ModeToggle } from "@/components/ui/toggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Interview",
  description:
    "AI-powered technical interview with voice, diagrams, and assessment.",
};

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-violet-700 dark:focus-visible:outline-amber-300";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ClerkProvider>
            <header className="border-b-2 border-slate-900 bg-amber-50 text-slate-900 dark:border-slate-200 dark:bg-slate-950 dark:text-slate-100">
              <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
                <Link
                  href="/"
                  className={`flex min-h-11 items-center gap-2 rounded-lg ${FOCUS}`}
                >
                  <span className="flex size-10 -rotate-6 items-center justify-center rounded-xl border-2 border-slate-900 bg-amber-300 text-slate-900">
                    <GraduationCap aria-hidden="true" className="size-5" />
                  </span>
                  <span className="text-xl font-extrabold">AI Interview</span>
                </Link>

                <nav aria-label="Main" className="flex items-center gap-2">
                  <Link
                    href="/#how"
                    className={`hidden min-h-11 items-center rounded-full px-4 text-sm font-bold hover:bg-amber-200 sm:inline-flex dark:hover:bg-slate-800 ${FOCUS}`}
                  >
                    How it works
                  </Link>

                  <ModeToggle />

                  <Show when="signed-out">
                    <SignInButton>
                      <button
                        type="button"
                        className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-bold hover:bg-amber-200 dark:hover:bg-slate-800 ${FOCUS}`}
                      >
                        Sign in
                      </button>
                    </SignInButton>

                    <SignUpButton>
                      <button
                        type="button"
                        className={`min-h-11 cursor-pointer rounded-full border-2 border-slate-900 bg-violet-700 px-5 text-sm font-bold text-white shadow-[3px_3px_0_0_#0f172a] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 dark:border-slate-200 dark:shadow-[3px_3px_0_0_#e2e8f0] ${FOCUS}`}
                      >
                        Get started
                      </button>
                    </SignUpButton>
                  </Show>

                  <Show when="signed-in">
                    <UserButton />
                  </Show>
                </nav>
              </div>
            </header>
            {children}
          </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
