import Link from "next/link";
import { HeroDemo } from "@/components/HeroDemo";
import { HowToUse } from "@/components/HowToUse";
import { LessonList, StreakBadge } from "@/components/LessonList";
import { SiteIntro } from "@/components/SiteIntro";

export default function Home() {
  return (
    <main className="home">
      <SiteIntro />
      <nav className="brand" aria-label="See the Math">
        <Link href="/" className="wordmark">
          See the <span>Math</span>
        </Link>
        <div className="brand-right">
          <a href="#how" className="nav-link">How to use</a>
          <StreakBadge />
        </div>
      </nav>
      <header className="hero">
        <h1>Maths you can see and touch.</h1>
        <p>
          Forty-three three-minute lessons, one idea at a time, from counting in Kindergarten to calculus. You move things, the maths answers
          back.
        </p>
        <div className="hero-actions">
          <a href="#levels" className="primary">Pick your level</a>
          <a href="#how" className="link-button">How it works</a>
        </div>
      </header>
      <HeroDemo />
      <HowToUse />
      <LessonList />
      <footer className="note">
        Built with ADHD learners in mind. A learning tool, not a medical or treatment tool. Your progress and answers stay in this
        browser. We only count anonymous page visits (no cookies, no names) to see which lessons get used. The optional Focus helper uses the camera only on this device and never records or sends video.
      </footer>
    </main>
  );
}
