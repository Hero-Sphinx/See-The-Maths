export interface LessonInfo {
  id: string;
  title: string;
  idea: string;
  minutes: number;
  href: string;
  ready: boolean;
}

export const LESSONS: LessonInfo[] = [
  {
    id: "derivative-slope",
    title: "The derivative is a slope",
    idea: "Drag a point along a curve and watch how steep it is right there.",
    minutes: 3,
    href: "/lessons/derivative-slope",
    ready: true,
  },
  {
    id: "limits",
    title: "Limits: getting closer",
    idea: "Sneak up on a value without touching it.",
    minutes: 3,
    href: "/lessons/limits",
    ready: true,
  },
  { id: "chain-rule", title: "The chain rule", idea: "Two machines, one after the other.", minutes: 3, href: "#", ready: false },
  { id: "area", title: "Area under a curve", idea: "Fill it with rectangles, then make them thinner.", minutes: 3, href: "#", ready: false },
];
