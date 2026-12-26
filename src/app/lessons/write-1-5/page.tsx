import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { Write15Lesson } from "./Write15Lesson";

export const metadata: Metadata = { title: "Write 1 to 5 · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="write-1-5">
      <Write15Lesson />
    </LessonIntro>
  );
}
