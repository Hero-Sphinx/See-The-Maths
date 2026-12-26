import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { FactoringLesson } from "./FactoringLesson";

export const metadata: Metadata = { title: "Factoring · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="factoring">
      <FactoringLesson />
    </LessonIntro>
  );
}
