import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { MoreLessLesson } from "./MoreLessLesson";

export const metadata: Metadata = { title: "More or fewer · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="more-less">
      <MoreLessLesson />
    </LessonIntro>
  );
}
