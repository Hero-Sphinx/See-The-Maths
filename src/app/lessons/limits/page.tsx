import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { LimitsLesson } from "./LimitsLesson";

export const metadata: Metadata = { title: "Limits: getting closer · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="limits">
      <LimitsLesson />
    </LessonIntro>
  );
}
