import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { beforeAll, describe, expect, it } from "vitest";
import { AddLesson } from "@/app/lessons/add-10/AddLesson";
import { AreaPerimeterLesson } from "@/app/lessons/area-perimeter/AreaPerimeterLesson";
import { ArraysLesson } from "@/app/lessons/arrays/ArraysLesson";
import { CountLesson } from "@/app/lessons/count/CountLesson";
import { DecimalsLesson } from "@/app/lessons/decimals/DecimalsLesson";
import { EqualFractionsLesson } from "@/app/lessons/equal-fractions/EqualFractionsLesson";
import { ExponentsLesson } from "@/app/lessons/exponents/ExponentsLesson";
import { FractionsLesson } from "@/app/lessons/fractions/FractionsLesson";
import { IntegersLesson } from "@/app/lessons/integers/IntegersLesson";
import { MoreLessLesson } from "@/app/lessons/more-less/MoreLessLesson";
import { NegativesLesson } from "@/app/lessons/negatives/NegativesLesson";
import { PatternsLesson } from "@/app/lessons/patterns/PatternsLesson";
import { PercentLesson } from "@/app/lessons/percent/PercentLesson";
import { PlaceValueLesson } from "@/app/lessons/place-value/PlaceValueLesson";
import { RatiosLesson } from "@/app/lessons/ratios/RatiosLesson";
import { SkipCountLesson } from "@/app/lessons/skip-count/SkipCountLesson";
import { TakeAwayLesson } from "@/app/lessons/take-away/TakeAwayLesson";
import { VolumeLesson } from "@/app/lessons/volume/VolumeLesson";
import { Write15Lesson } from "@/app/lessons/write-1-5/Write15Lesson";
import { Write610Lesson } from "@/app/lessons/write-6-10/Write610Lesson";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const click = (name: string | RegExp, times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getByRole("button", { name }));
};
const answer = ([a, b]: [string, string]) => {
  click(a);
  click("Next question");
  click(b);
  click("Continue");
};
const slide = (label: RegExp, value: number) =>
  fireEvent.change(screen.getByRole("slider", { name: label }), { target: { value: String(value) } });

/** Each case: the lesson, its two correct quiz answers, and the explore steps to finish. */
/** Writing lessons without a finger: "I wrote it on paper" on each number. */
const writeOnPaper = (count: number) => {
  for (let i = 0; i < count; i++) {
    click("I wrote it on paper");
    if (i < count - 1) click("Next number");
  }
};

const CASES: [string, ComponentType, [string, string], () => void][] = [
  ["Write 1 to 5", Write15Lesson, ["3", "at the top"], () => writeOnPaper(5)],
  ["Write 6 to 10", Write610Lesson, ["1 and 0", "7"], () => writeOnPaper(5)],
  ["Count to 10", CountLesson, ["5", "8"], () => { click("Add an apple", 7); click("Count these"); click("8"); }],
  ["More or fewer", MoreLessLesson, ["6 apples", "neither, they are the same"], () => { click("Apples"); click("Make them the same"); click("Add a pear", 3); }],
  ["Adding within 10", AddLesson, ["7", "4"], () => { click("Push them together"); click("7"); click("Make 10"); click("Add a pear", 4); }],
  ["Take away", TakeAwayLesson, ["5", "0"], () => { click("Take one away", 4); click("Put one back"); click("Your turn"); click("3"); }],
  ["Tens and ones", PlaceValueLesson, ["4 tens", "36"], () => { click("Add a ten", 3); click("Add a one", 4); click("Read a number"); click("52"); }],
  ["Skip counting", SkipCountLesson, ["20", "8"], () => { click("Hop 5", 6); click("Count by 10s"); click("40"); }],
  ["Arrays", ArraysLesson, ["15 chairs", "6 × 4"], () => { slide(/^rows =/, 3); slide(/^in each row =/, 4); click("Try one"); click("20"); }],
  ["Fractions", FractionsLesson, ["1/4", "1/2"], () => { slide(/^parts shaded =/, 3); click("Compare"); click("1/2"); }],
  ["Equal fractions", EqualFractionsLesson, ["2/4", "3/4"], () => { slide(/^cut each part into =/, 2); click("Your turn"); click("4"); }],
  ["Area and perimeter", AreaPerimeterLesson, ["12", "14"], () => { slide(/^long =/, 6); slide(/^wide =/, 2); expect(screen.getByText(/fence is wrong/)).toBeInTheDocument(); slide(/^long =/, 4); slide(/^wide =/, 3); click("Walk the edge"); click("14"); }],
  ["Decimals", DecimalsLesson, ["3 tenths", "0.5"], () => { slide(/^tenths =/, 3); slide(/^hundredths =/, 5); click("Compare"); click("0.5"); }],
  ["Volume", VolumeLesson, ["12", "how much space is inside"], () => { slide(/^length =/, 4); slide(/^width =/, 3); slide(/^height =/, 2); click("Your turn"); click("30"); }],
  ["Ratios", RatiosLesson, ["4 cups", "2 : 6"], () => { slide(/^batches =/, 3); click("Lemonade"); click("12"); }],
  ["Below zero", NegativesLesson, ["−3°", "−8°"], () => { click("Colder by 1°", 5); click("Which is colder?"); click("−5°"); }],
  ["Adding integers", IntegersLesson, ["2", "−2"], () => { slide(/^add =/, 5); click("Add a negative"); click("−2"); }],
  ["Percent", PercentLesson, ["20", "30%"], () => { slide(/^per cent =/, 25); click("Use it"); click("20"); }],
  ["Pattern rules", PatternsLesson, ["3n + 1", "21 tiles"], () => { slide(/^m =/, 2); slide(/^b =/, 1); click("Predict"); click("21"); }],
  ["Exponents", ExponentsLesson, ["16", "5 × 5 × 5"], () => { click("Fold it", 5); click("Try 3⁴"); click("81"); }],
];

describe("every K–8 lesson can be finished with taps and sliders only", () => {
  it.each(CASES)("%s", (_name, Lesson, answers, explore) => {
    render(<Lesson />);
    answer(answers);
    explore();
    click("Final check");
    answer(answers);
    expect(screen.getByLabelText("Warm-up 2/2 → Final 2/2")).toBeInTheDocument();
  });
});
