import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { DecimalsLesson } from "./DecimalsLesson";

export const metadata: Metadata = { title: "Decimals · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="decimals">
      <DecimalsLesson />
    </LessonIntro>
  );
}
