import type { Metadata } from "next";
import { LimitsLesson } from "./LimitsLesson";

export const metadata: Metadata = { title: "Limits: getting closer · See the Math" };

export default function Page() {
  return <LimitsLesson />;
}
