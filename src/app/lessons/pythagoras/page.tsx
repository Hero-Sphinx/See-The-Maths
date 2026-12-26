import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { PythagorasLesson } from "./PythagorasLesson";

export const metadata: Metadata = { title: "Pythagoras · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="pythagoras">
      <PythagorasLesson />
    </LessonIntro>
  );
}
