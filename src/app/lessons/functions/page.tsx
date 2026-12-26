import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { FunctionsLesson } from "./FunctionsLesson";

export const metadata: Metadata = { title: "What is a function? · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="functions">
      <FunctionsLesson />
    </LessonIntro>
  );
}
