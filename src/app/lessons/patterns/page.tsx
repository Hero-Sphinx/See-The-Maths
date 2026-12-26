import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { PatternsLesson } from "./PatternsLesson";

export const metadata: Metadata = { title: "Pattern rules · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="patterns">
      <PatternsLesson />
    </LessonIntro>
  );
}
