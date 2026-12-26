import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { ExponentialLesson } from "./ExponentialLesson";

export const metadata: Metadata = { title: "Exponential growth · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="exponential">
      <ExponentialLesson />
    </LessonIntro>
  );
}
