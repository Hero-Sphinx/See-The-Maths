import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { ChainLesson } from "./ChainLesson";

export const metadata: Metadata = { title: "The chain rule · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="chain-rule">
      <ChainLesson />
    </LessonIntro>
  );
}
