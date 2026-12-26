import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { RelatedRatesLesson } from "./RelatedRatesLesson";

export const metadata: Metadata = { title: "Related rates · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="related-rates">
      <RelatedRatesLesson />
    </LessonIntro>
  );
}
