import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { OptimisationLesson } from "./OptimisationLesson";

export const metadata: Metadata = { title: "Optimisation · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="optimisation">
      <OptimisationLesson />
    </LessonIntro>
  );
}
