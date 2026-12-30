import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import LandingPage from '../../pages/LandingPage';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { updateStats } from '../../store/slices/progressSlice';
import LoadingSpinner from '../ui/LoadingSpinner';
import Footer from './Footer';
import Header from './Header';
import Sidebar from './Sidebar';

const DashboardPage = lazy(() => import('../../pages/DashboardPage'));
const QuestionsPage = lazy(() => import('../../pages/QuestionsPage'));
const QuestionDetailPage = lazy(() => import('../../pages/QuestionDetailPage'));
const StudyPlanPage = lazy(() => import('../../pages/StudyPlanPage'));
const AnalyticsPage = lazy(() => import('../../pages/AnalyticsPage'));

const RouteFallback: React.FC = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <LoadingSpinner size="md" label="Loading workspace" />
  </div>
);

const AppShell: React.FC = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { mode } = useAppSelector((state) => state.theme);
  const { items } = useAppSelector((state) => state.questions);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isLanding = location.pathname === '/';
  const hasSidebar = !isLanding;

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const completed = items.filter((q) => q.status === 'completed');
    const inProgress = items.filter((q) => q.status === 'in-progress');
    const notStarted = items.filter((q) => q.status === 'not-started');
    const bookmarked = items.filter((q) => q.bookmarked);

    dispatch(
      updateStats({
        total: items.length,
        completed: completed.length,
        inProgress: inProgress.length,
        notStarted: notStarted.length,
        bookmarked: bookmarked.length,
        totalMinutes: items.reduce((sum, q) => sum + q.estMinutes, 0),
        completedMinutes: completed.reduce((sum, q) => sum + q.estMinutes, 0),
      })
    );
  }, [items, dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f5f0] dark:bg-[#111110] text-stone-900 dark:text-stone-100">
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2400,
          style: {
            background: mode === 'dark' ? '#1b1917' : '#ffffff',
            color: mode === 'dark' ? '#f5f2eb' : '#1c1917',
            border: mode === 'dark' ? '1px solid #2e2b27' : '1px solid #e4dfd5',
            fontSize: '0.875rem',
          },
        }}
      />

      <Header
        hasSidebar={hasSidebar}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      <div className="flex-1 flex pt-16">
        {hasSidebar && (
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        )}

        <main
          className={`flex-1 min-w-0 transition-all duration-200 ${
            hasSidebar ? 'md:pl-64' : ''
          }`}
        >
          {isLanding ? (
            <Routes>
              <Route path="/" element={<LandingPage />} />
            </Routes>
          ) : (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/questions" element={<QuestionsPage />} />
                  <Route path="/question/:id" element={<QuestionDetailPage />} />
                  <Route path="/study-plan" element={<StudyPlanPage />} />
                  <Route path="/progress" element={<AnalyticsPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </div>
          )}
        </main>
      </div>

      <Footer hasSidebar={hasSidebar} />
    </div>
  );
};

export default AppShell;
