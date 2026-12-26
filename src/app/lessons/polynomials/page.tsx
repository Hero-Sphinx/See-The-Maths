import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { PolynomialsLesson } from "./PolynomialsLesson";

export const metadata: Metadata = { title: "Polynomials: ends and turns · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="polynomials">
      <PolynomialsLesson />
    </LessonIntro>
  );
}
