import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { ArraysLesson } from "./ArraysLesson";

export const metadata: Metadata = { title: "Multiply with arrays · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="arrays">
      <ArraysLesson />
    </LessonIntro>
  );
}
