import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { UnitCircleLesson } from "./UnitCircleLesson";

export const metadata: Metadata = { title: "The unit circle · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="unit-circle">
      <UnitCircleLesson />
    </LessonIntro>
  );
}
