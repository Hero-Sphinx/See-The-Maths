import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { SequencesLesson } from "./SequencesLesson";

export const metadata: Metadata = { title: "Sequences and series · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="sequences">
      <SequencesLesson />
    </LessonIntro>
  );
}
