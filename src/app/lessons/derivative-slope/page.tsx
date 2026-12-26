import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { DerivativeLesson } from "./DerivativeLesson";

export const metadata: Metadata = { title: "The derivative is a slope · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="derivative-slope">
      <DerivativeLesson />
    </LessonIntro>
  );
}
