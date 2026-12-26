import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { IntegersLesson } from "./IntegersLesson";

export const metadata: Metadata = { title: "Adding integers · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="integers">
      <IntegersLesson />
    </LessonIntro>
  );
}
