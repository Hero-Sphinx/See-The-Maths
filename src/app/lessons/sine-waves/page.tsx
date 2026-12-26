import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { SineWavesLesson } from "./SineWavesLesson";

export const metadata: Metadata = { title: "Sine waves · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="sine-waves">
      <SineWavesLesson />
    </LessonIntro>
  );
}
