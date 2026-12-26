import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { FractionsLesson } from "./FractionsLesson";

export const metadata: Metadata = { title: "Fractions · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="fractions">
      <FractionsLesson />
    </LessonIntro>
  );
}
