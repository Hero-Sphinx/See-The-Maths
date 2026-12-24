import { LessonList } from "@/components/LessonList";

export default function Home() {
  return (
    <main className="home">
      <header className="hero">
        <p className="eyebrow">See the Math</p>
        <h1>Maths you can see and touch.</h1>
        <p>Short lessons, 3 minutes or less, one idea per screen. Drag, slide and watch the maths happen.</p>
      </header>
      <LessonList />
      <footer className="note">
        A learning tool built with ADHD learners in mind. It is not a medical or treatment tool. Your progress stays in
        this browser.
      </footer>
    </main>
  );
}
