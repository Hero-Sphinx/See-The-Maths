import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { QuadraticsLesson } from "./QuadraticsLesson";

export const metadata: Metadata = { title: "Quadratics: the shape of x² · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="quadratics">
      <QuadraticsLesson />
    </LessonIntro>
  );
}
