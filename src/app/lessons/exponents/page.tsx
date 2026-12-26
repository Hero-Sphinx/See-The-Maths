import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { ExponentsLesson } from "./ExponentsLesson";

export const metadata: Metadata = { title: "Exponents · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="exponents">
      <ExponentsLesson />
    </LessonIntro>
  );
}
