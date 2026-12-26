import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { PercentLesson } from "./PercentLesson";

export const metadata: Metadata = { title: "Percent · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="percent">
      <PercentLesson />
    </LessonIntro>
  );
}
