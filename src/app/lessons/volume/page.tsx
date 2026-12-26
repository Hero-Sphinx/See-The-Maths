import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { VolumeLesson } from "./VolumeLesson";

export const metadata: Metadata = { title: "Volume · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="volume">
      <VolumeLesson />
    </LessonIntro>
  );
}
