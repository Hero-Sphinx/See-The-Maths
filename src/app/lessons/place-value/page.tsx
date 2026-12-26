import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { PlaceValueLesson } from "./PlaceValueLesson";

export const metadata: Metadata = { title: "Tens and ones · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="place-value">
      <PlaceValueLesson />
    </LessonIntro>
  );
}
