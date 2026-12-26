import type { Metadata } from "next";
import { LinesLesson } from "./LinesLesson";

export const metadata: Metadata = { title: "Lines: y = mx + b · See the Math" };

export default function Page() {
  return <LinesLesson />;
}
