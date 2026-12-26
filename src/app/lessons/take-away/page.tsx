import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { TakeAwayLesson } from "./TakeAwayLesson";

export const metadata: Metadata = { title: "Take away · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="take-away">
      <TakeAwayLesson />
    </LessonIntro>
  );
}
