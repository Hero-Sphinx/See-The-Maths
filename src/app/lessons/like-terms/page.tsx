import type { Metadata } from "next";
import { LessonIntro } from "@/components/LessonIntro";
import { LikeTermsLesson } from "./LikeTermsLesson";

export const metadata: Metadata = { title: "Collect like terms · See the Math" };

export default function Page() {
  return (
    <LessonIntro id="like-terms">
      <LikeTermsLesson />
    </LessonIntro>
  );
}
