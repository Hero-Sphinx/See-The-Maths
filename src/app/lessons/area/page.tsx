import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { AreaLesson } from "./AreaLesson";

export const metadata: Metadata = { title: "Area under a curve · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="area">
      <AreaLesson />
    </LessonIntro>
  );
}
