import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { TrigRatiosLesson } from "./TrigRatiosLesson";

export const metadata: Metadata = { title: "SOH CAH TOA · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="trig-ratios">
      <TrigRatiosLesson />
    </LessonIntro>
  );
}
