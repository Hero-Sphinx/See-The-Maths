import type { Metadata } from "next";
import { BalanceLesson } from "./BalanceLesson";

export const metadata: Metadata = { title: "Solve for x: keep it balanced · See the Math" };

export default function Page() {
  return <BalanceLesson />;
}
