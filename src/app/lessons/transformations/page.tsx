import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { TransformLesson } from "./TransformLesson";

export const metadata: Metadata = { title: "Shift and stretch a graph · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="transformations">
      <TransformLesson />
    </LessonIntro>
  );
}
