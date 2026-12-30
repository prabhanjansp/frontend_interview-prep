import React from 'react';
import { Link } from 'react-router-dom';
import { sectionNames } from '../../data/questions';
import { useAppSelector } from '../../store/hooks';

interface FooterProps {
  hasSidebar: boolean;
}

const Footer: React.FC<FooterProps> = ({ hasSidebar }) => {
  const { total, completed } = useAppSelector((state) => state.progress.stats);
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`border-t border-[#e4dfd5] dark:border-[#2e2b27] bg-[#fbfaf7] dark:bg-[#141311] transition-all duration-200 ${
        hasSidebar ? 'md:pl-64' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500 dark:text-stone-400">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-stone-800 dark:text-stone-200">
            FrontendPrep
          </span>
          <span>•</span>
          <span className="font-mono">
            {total} artifacts • {sectionNames.length} tracks ({completed} completed)
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/questions" className="hover:text-stone-900 dark:hover:text-stone-100 transition">
            Questions
          </Link>
          <Link to="/study-plan" className="hover:text-stone-900 dark:hover:text-stone-100 transition">
            Study Plan
          </Link>
          <Link to="/progress" className="hover:text-stone-900 dark:hover:text-stone-100 transition">
            Analytics
          </Link>
          <span className="hidden sm:inline text-stone-400 dark:text-stone-600">
            © {currentYear}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
