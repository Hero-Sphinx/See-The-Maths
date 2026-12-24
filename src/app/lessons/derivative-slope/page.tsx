import type { Metadata } from "next";
import { DerivativeLesson } from "./DerivativeLesson";

export const metadata: Metadata = { title: "The derivative is a slope · See the Math" };

export default function Page() {
  return <DerivativeLesson />;
}
