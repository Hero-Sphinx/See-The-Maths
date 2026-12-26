/** The "How to use" section on the home page. Plain steps, in the order you do them. */
export function HowToUse() {
  return (
    <section id="how" aria-labelledby="how-title" className="how">
      <h2 id="how-title">How to use See the Math</h2>
      <ol className="how-steps">
        <li>
          <strong>Pick your level.</strong> Kindergarten to Grade 12, or Calculus. Not sure? Pick the grade you are in, or
          one below it to warm up. Young learners can tap &ldquo;Read it to me&rdquo; on any screen.
        </li>
        <li>
          <strong>Press Start on lesson 1.</strong> Each lesson takes about 3 minutes and shows one step at a time. The bar
          at the top shows how far you are.
        </li>
        <li>
          <strong>Answer the warm-up.</strong> 2 quick questions. Guessing is fine: they are only there so you can see how
          much you learned at the end.
        </li>
        <li>
          <strong>Move things and watch.</strong> Drag the green dot, slide a slider or press a button. The maths changes
          straight away. If you are not sure what to do, read the line that starts with ↳.
        </li>
        <li>
          <strong>Finish with the final check.</strong> The same 2 questions again. You see your score before and after,
          and the lesson gets a ✓ on your path.
        </li>
      </ol>
      <ul className="how-tips">
        <li>No account needed. Your progress stays in this browser only.</li>
        <li>Keyboard works everywhere: Tab moves between controls, arrow keys move a slider, Enter presses a button.</li>
        <li>Lost? Press &ldquo;← All lessons&rdquo; at the top of any lesson to come back here.</li>
      </ul>
    </section>
  );
}
