import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { VectorsLesson } from "./VectorsLesson";

export const metadata: Metadata = { title: "Vectors · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="vectors">
      <VectorsLesson />
    </LessonIntro>
  );
}
