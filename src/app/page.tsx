import Link from "next/link";
import { HeroDemo } from "@/components/HeroDemo";
import { LessonList, StreakBadge } from "@/components/LessonList";

export default function Home() {
  return (
    <main className="home">
      <nav className="brand" aria-label="See the Math">
        <Link href="/" className="wordmark">
          See the <span>Math</span>
        </Link>
        <StreakBadge />
      </nav>
      <header className="hero">
        <h1>Maths you can see and touch.</h1>
        <p>Three-minute lessons, one idea at a time. You move things, the maths answers back.</p>
      </header>
      <HeroDemo />
      <LessonList />
      <footer className="note">
        Built with ADHD learners in mind. A learning tool, not a medical or treatment tool. Your progress stays in this
        browser and is never sent anywhere.
      </footer>
    </main>
  );
}
