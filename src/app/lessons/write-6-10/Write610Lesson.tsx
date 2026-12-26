"use client";

import { WritingLesson } from "@/components/WritingLesson";
import { WRITE_6_10_CHECK } from "@/lib/quiz";

export function Write610Lesson() {
  return (
    <WritingLesson
      id="write-6-10"
      numbers={["6", "7", "8", "9", "10"]}
      kinds={["ball", "cookie", "star", "duck", "apple"]}
      check={WRITE_6_10_CHECK}
      takeaway="10 is a 1 and a 0 side by side. Write the 1 first, then the 0."
    />
  );
}
