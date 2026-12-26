import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { BalanceLesson } from "./BalanceLesson";

export const metadata: Metadata = { title: "Solve for x: keep it balanced · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="balance">
      <BalanceLesson />
    </LessonIntro>
  );
}
