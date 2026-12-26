import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { LogLesson } from "./LogLesson";

export const metadata: Metadata = { title: "Logarithms undo exponents · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="logarithms">
      <LogLesson />
    </LessonIntro>
  );
}
