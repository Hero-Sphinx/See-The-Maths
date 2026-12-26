import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { Write610Lesson } from "./Write610Lesson";

export const metadata: Metadata = { title: "Write 6 to 10 · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="write-6-10">
      <Write610Lesson />
    </LessonIntro>
  );
}
