import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { WritingPost } from './pages/WritingPost';
import { useMotionVariants } from './hooks/useMotionVariants';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Home() {
  const { fadeUp, staggerContainer } = useMotionVariants();
  const hasPlayedStagger = sessionStorage.getItem('home-stagger-played') === 'true';

  useEffect(() => {
    if (!hasPlayedStagger) {
      sessionStorage.setItem('home-stagger-played', 'true');
    }
  }, [hasPlayedStagger]);

  return (
    <div className="min-h-screen max-w-[640px] mx-auto px-6 py-24 md:py-32 flex flex-col gap-24">
      <motion.main
        variants={staggerContainer}
        initial={hasPlayedStagger ? 'show' : 'hidden'}
        animate="show"
        className="flex flex-col gap-24"
      >
        {/* Intro */}
        <motion.section variants={fadeUp} className="flex flex-col gap-6 max-w-[60ch]">
          <div className="flex flex-col gap-1">
            <h1 className="text-[20px] font-semibold optical-align">Ariel</h1>
            <p className="text-[#737373] dark:text-[#888888]">Design Engineer</p>
          </div>

          <div className="flex flex-col gap-4">
            <p>
              Team lead at <a href="#" className="link-underline">Autonomi</a>, building AI-native compliance tooling.
              Focused on the intersection of design and engineering — component
              systems, interaction patterns, developer-facing interfaces.
            </p>
            <p>
              Previously: <a href="#" className="link-underline">Yetto</a>, <a href="#" className="link-underline">Zipper</a>.
            </p>
          </div>

          <div className="flex items-center gap-4 text-[#737373] dark:text-[#888888] mt-2">
            <a href="#" className="link-hover group flex items-center gap-1">
              GitHub <span className="arrow-hover transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]">&#x2197;</span>
            </a>
            <a href="#" className="link-hover group flex items-center gap-1">
              X <span className="arrow-hover transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]">&#x2197;</span>
            </a>
            <a href="mailto:arielconti10@gmail.com" className="link-hover group flex items-center gap-1">
              Email <span className="arrow-hover transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]">&#x2197;</span>
            </a>
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section variants={fadeUp} className="flex flex-col gap-6">
          <h2 className="text-[11px] uppercase tracking-widest text-[#737373] dark:text-[#888888] font-medium">Experience</h2>
          <div className="flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between py-3 border-b border-[#E5E5E5] dark:border-[#262626] group hover:bg-[#171717]/[0.02] dark:hover:bg-[#EDEDED]/[0.02] transition-colors duration-200 -mx-3 px-3 rounded-md">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                <span className="font-medium">Design Engineer & Team Lead</span>
                <span className="text-[#737373] dark:text-[#888888] hidden sm:inline">,</span>
                <a href="#" className="link-underline text-[#737373] dark:text-[#888888]">Autonomi</a>
              </div>
              <span className="font-mono text-[13px] text-[#737373] dark:text-[#888888] tabular-nums mt-1 sm:mt-0">2024–present</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between py-3 border-b border-[#E5E5E5] dark:border-[#262626] group hover:bg-[#171717]/[0.02] dark:hover:bg-[#EDEDED]/[0.02] transition-colors duration-200 -mx-3 px-3 rounded-md">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                <span className="font-medium">Founding Engineer</span>
                <span className="text-[#737373] dark:text-[#888888] hidden sm:inline">,</span>
                <a href="#" className="link-underline text-[#737373] dark:text-[#888888]">Zipper</a>
              </div>
              <span className="font-mono text-[13px] text-[#737373] dark:text-[#888888] tabular-nums mt-1 sm:mt-0">2023–2024</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between py-3 border-b border-[#E5E5E5] dark:border-[#262626] group hover:bg-[#171717]/[0.02] dark:hover:bg-[#EDEDED]/[0.02] transition-colors duration-200 -mx-3 px-3 rounded-md">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                <span className="font-medium">Founding Engineer</span>
                <span className="text-[#737373] dark:text-[#888888] hidden sm:inline">,</span>
                <a href="#" className="link-underline text-[#737373] dark:text-[#888888]">Yetto</a>
              </div>
              <span className="font-mono text-[13px] text-[#737373] dark:text-[#888888] tabular-nums mt-1 sm:mt-0">2022–2023</span>
            </div>
          </div>
        </motion.section>

        {/* Writing */}
        <motion.section variants={fadeUp} className="flex flex-col gap-6">
          <h2 className="text-[11px] uppercase tracking-widest text-[#737373] dark:text-[#888888] font-medium">Writing</h2>
          <div className="flex flex-col">
            <Link to="/writing/transition-weight" className="flex flex-col sm:flex-row sm:items-baseline justify-between py-3 border-b border-[#E5E5E5] dark:border-[#262626] group hover:bg-[#171717]/[0.02] dark:hover:bg-[#EDEDED]/[0.02] transition-colors duration-200 -mx-3 px-3 rounded-md outline-none focus-visible:bg-[#171717]/[0.02] dark:focus-visible:bg-[#EDEDED]/[0.02]">
              <span className="font-medium link-underline">The weight of a transition</span>
              <span className="font-mono text-[13px] text-[#737373] dark:text-[#888888] tabular-nums mt-1 sm:mt-0">Feb 2026</span>
            </Link>
            <Link to="/writing/concentric-radii" className="flex flex-col sm:flex-row sm:items-baseline justify-between py-3 border-b border-[#E5E5E5] dark:border-[#262626] group hover:bg-[#171717]/[0.02] dark:hover:bg-[#EDEDED]/[0.02] transition-colors duration-200 -mx-3 px-3 rounded-md outline-none focus-visible:bg-[#171717]/[0.02] dark:focus-visible:bg-[#EDEDED]/[0.02]">
              <span className="font-medium link-underline">Concentric radii</span>
              <span className="font-mono text-[13px] text-[#737373] dark:text-[#888888] tabular-nums mt-1 sm:mt-0">Jan 2026</span>
            </Link>
            <Link to="/writing/spacing-tokens" className="flex flex-col sm:flex-row sm:items-baseline justify-between py-3 border-b border-[#E5E5E5] dark:border-[#262626] group hover:bg-[#171717]/[0.02] dark:hover:bg-[#EDEDED]/[0.02] transition-colors duration-200 -mx-3 px-3 rounded-md outline-none focus-visible:bg-[#171717]/[0.02] dark:focus-visible:bg-[#EDEDED]/[0.02]">
              <span className="font-medium link-underline">Spacing tokens</span>
              <span className="font-mono text-[13px] text-[#737373] dark:text-[#888888] tabular-nums mt-1 sm:mt-0">Dec 2025</span>
            </Link>
          </div>
        </motion.section>

        {/* Personal Details */}
        <motion.section variants={fadeUp} className="flex flex-col gap-4 text-[#737373] dark:text-[#888888] max-w-[60ch]">
          <p>
            Based in Lisbon. Interested in reggae sound systems, Aristotelian philosophy,
            and making pasta from scratch.
          </p>
        </motion.section>

        {/* Footer */}
        <motion.footer variants={fadeUp} className="pt-8 border-t border-[#E5E5E5] dark:border-[#262626] flex flex-col sm:flex-row justify-between text-[13px] text-[#737373] dark:text-[#888888]">
          <p>&copy; 2026 Ariel &middot; Built with React & Tailwind</p>
          <p className="font-mono mt-2 sm:mt-0">v1.0.0</p>
        </motion.footer>
      </motion.main>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setTheme('dark');
    }

    // Easter egg for developers
    console.log('%cCrafted with care.', 'font-family: monospace; font-size: 12px; color: #737373;');
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.add('no-transitions');

    if (theme === 'light') {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setTheme('dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setTheme('light');
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.classList.remove('no-transitions');
      });
    });
  };

  return (
    <Router>
      <ScrollToTop />

      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 md:top-8 md:right-8 z-50">
        <button
          onClick={toggleTheme}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md text-[#737373] hover:text-[#171717] dark:text-[#888888] dark:hover:text-[#EDEDED] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#0A0A0A] outline-none"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <Moon size={14} strokeWidth={2} /> : <Sun size={14} strokeWidth={2} />}
        </button>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/writing/:slug" element={<WritingPost />} />
      </Routes>
    </Router>
  );
}
