import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { EqualFractionsLesson } from "./EqualFractionsLesson";

export const metadata: Metadata = { title: "Equal fractions · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="equal-fractions">
      <EqualFractionsLesson />
    </LessonIntro>
  );
}
