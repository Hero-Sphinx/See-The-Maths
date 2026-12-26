"use client";

import { WritingLesson } from "@/components/WritingLesson";
import { WRITE_1_5_CHECK } from "@/lib/quiz";

export function Write15Lesson() {
  return (
    <WritingLesson
      id="write-1-5"
      numbers={["1", "2", "3", "4", "5"]}
      kinds={["star", "duck", "fish", "balloon", "apple"]}
      check={WRITE_1_5_CHECK}
      takeaway="Numbers start at the top. Follow the same path every time and your hand learns it."
    />
  );
}
