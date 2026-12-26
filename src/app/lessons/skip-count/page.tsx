import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { SkipCountLesson } from "./SkipCountLesson";

export const metadata: Metadata = { title: "Skip counting · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="skip-count">
      <SkipCountLesson />
    </LessonIntro>
  );
}
