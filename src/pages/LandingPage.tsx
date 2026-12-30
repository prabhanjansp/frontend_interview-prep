import React from 'react';
import { FaArrowRight, FaCode, FaFire, FaPlay } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import heroArtifactImg from '../assets/hero-artifact.jpg';
import InteractiveTracksSection from '../components/landing/InteractiveTracksSection';
import LivePracticeWidget from '../components/landing/LivePracticeWidget';
import WorkflowShowcase from '../components/landing/WorkflowShowcase';
import { sectionNames } from '../data/questions';
import { useAppSelector } from '../store/hooks';
import { calculateProgress, formatMinutes } from '../utils/helpers';

const LandingPage: React.FC = () => {
  const { items } = useAppSelector((state) => state.questions);
  const { stats, streak } = useAppSelector((state) => state.progress);

  const completionPct = calculateProgress(stats.completed, stats.total);

  return (
    <div className="animate-fade-in">
      {/* Hero Section: Editorial Copy + Framed Blueprint Art + Live Interactive Sandbox */}
      <section className="border-b border-[#e4dfd5] dark:border-[#2e2b27] bg-[#fbfaf7] dark:bg-[#141311]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy + Metrics */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-[#fbf1ec] dark:bg-[#2b1d17] text-[#a84826] dark:text-[#eb906e] border border-[#f2d4c7] dark:border-[#4c2d21]">
                  <FaCode className="w-3.5 h-3.5" />
                  {items.length} artifacts • {sectionNames.length} tracks • {formatMinutes(stats.totalMinutes)}
                </span>
                {streak > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60">
                    <FaFire className="w-3 h-3 text-amber-500" />
                    {streak}d streak
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-100 leading-[1.12]">
                Structured prep for{' '}
                <span className="text-[#c25934] dark:text-[#de734e]">
                  senior frontend interviews.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl">
                Practice JavaScript internals, React concurrency, TypeScript, browser APIs, CSS layout, and UI system design with live timers, instant answer verification, and local progress analytics.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  to="/questions"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#c25934] hover:bg-[#a84826] text-white shadow-xs transition"
                >
                  <FaPlay className="w-3 h-3" />
                  Browse All {items.length} Questions
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-white dark:bg-[#1b1917] text-stone-800 dark:text-stone-200 border border-[#e4dfd5] dark:border-[#2e2b27] hover:border-stone-400 dark:hover:border-stone-600 transition"
                >
                  Open Dashboard
                  <FaArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Live Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#e4dfd5] dark:border-[#2e2b27]">
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-stone-900 dark:text-stone-100 tabular-nums">
                    {stats.total}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">Questions</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-[#c25934] dark:text-[#de734e] tabular-nums">
                    {sectionNames.length}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">Core Tracks</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {stats.completed}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">Completed</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-amber-700 dark:text-amber-400 tabular-nums">
                    {completionPct}%
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">Your Mastery</div>
                </div>
              </div>
            </div>

            {/* Right: Framed Hero Editorial Artwork */}
            <div className="lg:col-span-6">
              <div className="surface-card overflow-hidden shadow-md group">
                <div className="artifact-header px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#c25934] dark:bg-[#de734e]" />
                    <span className="ml-1.5 text-xs font-mono font-semibold text-stone-700 dark:text-stone-200">
                      frontend-blueprint.artifact
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                    16 tracks • TypeScript
                  </span>
                </div>
                <div className="p-2.5 sm:p-3 bg-[#f7f5f0] dark:bg-[#1b1917] overflow-hidden">
                  <img
                    src={heroArtifactImg}
                    alt="Isometric architectural illustration of frontend component blueprints, DOM node tree, and practice stopwatch"
                    className="w-full h-auto rounded-lg object-cover border border-[#e4dfd5] dark:border-[#2e2b27] group-hover:scale-[1.01] transition-transform duration-500 dark:brightness-95"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Live Question Sandbox Banner */}
          <div className="pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#c25934] dark:text-[#de734e]">
                  Try A Question Live
                </p>
                <p className="text-sm text-stone-600 dark:text-stone-400">
                  Shuffle prompts, run the timer, reveal key points, and save real progress right here.
                </p>
              </div>
              <Link
                to="/questions?priority=high&status=not-started"
                className="text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline self-start sm:self-auto"
              >
                Jump to High-Priority Queue →
              </Link>
            </div>
            <LivePracticeWidget />
          </div>
        </div>
      </section>

      {/* Interactive 16-Track Curriculum Matrix */}
      <InteractiveTracksSection />

      {/* Illustrated Deliberate Practice Loop + Interactive 8-Week Stepper */}
      <WorkflowShowcase />

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="surface-card p-6 sm:p-10 bg-[#1c1917] dark:bg-[#1b1917] text-stone-100 border-[#2e2b27] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#de734e]">
              artifact://next-session
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to run through your next prep session?
            </h2>
            <p className="text-sm sm:text-base text-stone-300">
              Jump straight into high-priority questions, timebox your verbal explanations, and keep notes stored privately in your browser.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <Link
              to="/questions?priority=high&status=not-started"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#c25934] hover:bg-[#a84826] text-white transition"
            >
              Start High-Priority Queue
              <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/progress"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#292524] hover:bg-[#3a3532] text-stone-100 border border-[#44403c] transition"
            >
              View Analytics
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
