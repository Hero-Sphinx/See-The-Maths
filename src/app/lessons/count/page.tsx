import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { CountLesson } from "./CountLesson";

export const metadata: Metadata = { title: "Count to 10 · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="count">
      <CountLesson />
    </LessonIntro>
  );
}
