import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { LinesLesson } from "./LinesLesson";

export const metadata: Metadata = { title: "Lines: y = mx + b · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="lines">
      <LinesLesson />
    </LessonIntro>
  );
}
