import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { AreaPerimeterLesson } from "./AreaPerimeterLesson";

export const metadata: Metadata = { title: "Area and perimeter · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="area-perimeter">
      <AreaPerimeterLesson />
    </LessonIntro>
  );
}
