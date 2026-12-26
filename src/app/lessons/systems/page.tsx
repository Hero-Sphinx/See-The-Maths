import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { SystemsLesson } from "./SystemsLesson";

export const metadata: Metadata = { title: "Where two lines meet · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="systems">
      <SystemsLesson />
    </LessonIntro>
  );
}
