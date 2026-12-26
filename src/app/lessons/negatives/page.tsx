import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { NegativesLesson } from "./NegativesLesson";

export const metadata: Metadata = { title: "Below zero · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="negatives">
      <NegativesLesson />
    </LessonIntro>
  );
}
