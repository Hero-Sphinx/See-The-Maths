import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { BothSidesLesson } from "./BothSidesLesson";

export const metadata: Metadata = { title: "x on both sides · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="both-sides">
      <BothSidesLesson />
    </LessonIntro>
  );
}
