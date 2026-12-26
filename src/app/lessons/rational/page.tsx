import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { RationalLesson } from "./RationalLesson";

export const metadata: Metadata = { title: "Rational functions · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="rational">
      <RationalLesson />
    </LessonIntro>
  );
}
