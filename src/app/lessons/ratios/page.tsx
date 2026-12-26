import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { RatiosLesson } from "./RatiosLesson";

export const metadata: Metadata = { title: "Ratios · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="ratios">
      <RatiosLesson />
    </LessonIntro>
  );
}
