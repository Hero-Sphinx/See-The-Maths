import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { AddLesson } from "./AddLesson";

export const metadata: Metadata = { title: "Adding within 10 · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="add-10">
      <AddLesson />
    </LessonIntro>
  );
}
