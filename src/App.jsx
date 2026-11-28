import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { updateStats, updateStreak } from './store/slices/progressSlice';

// Layout Components
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Footer from './components/Layout/Footer';

// Page Components
import LandingPage from './components/Landing/LandingPage';
import Dashboard from './components/Dashboard/Dashboard';
import QuestionList from './components/Questions/QuestionList';
import QuestionDetail from './components/Questions/QuestionDetail';
import StudyPlan from './components/StudyPlan/StudyPlan';
import ProgressTracker from './components/Progress/ProgressTracker';

function App() {
  const dispatch = useDispatch();
  const { mode } = useSelector((state) => state.theme);
  const { items } = useSelector((state) => state.questions);

  // Update stats when questions change - with null checks
  useEffect(() => {
    const safeItems = items || [];
    const stats = {
      total: safeItems.length,
      completed: safeItems.filter(q => q && q.status === 'completed').length,
      inProgress: safeItems.filter(q => q && q.status === 'in-progress').length,
      notStarted: safeItems.filter(q => q && q.status === 'not-started').length,
      bookmarked: safeItems.filter(q => q && q.bookmarked).length,
    };
    dispatch(updateStats(stats));
  }, [items, dispatch]);

  // Track study streak
  useEffect(() => {
    const safeItems = items || [];
    const today = new Date().toDateString();
    const completedToday = safeItems.some(q => q && q.status === 'completed');
    if (completedToday) {
      dispatch(updateStreak());
    }
  }, [items, dispatch]);

  return (
    <Router>
      <div className={`min-h-screen bg-gray-50 dark:bg-dark-bg-100 ${mode === 'dark' ? 'dark' : ''}`}>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: mode === 'dark' ? '#1a1a2e' : '#ffffff',
              color: mode === 'dark' ? '#ffffff' : '#000000',
            },
          }}
        />
        
        {/* Header */}
        <Header />
        
        {/* Main Layout with Sidebar */}
        <div className="flex min-h-screen">
          {/* Sidebar - Handles its own responsive behavior */}
          <Sidebar />
          
          {/* Main Content Area */}
          <main className={`
            flex-1 
            transition-all duration-300 
            px-4 sm:px-6 lg:px-8 
            py-4 sm:py-6 lg:py-8
            mt-16 
            md:ml-64 
            min-h-screen
            bg-gray-50 dark:bg-dark-bg-100
          `}>
            <div className="max-w-7xl mx-auto">
              <Routes>
                {/* Landing Page - No sidebar needed */}
                <Route path="/" element={<LandingPage />} />
                
                {/* Main App Routes */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/questions" element={<QuestionList />} />
                <Route path="/question/:id" element={<QuestionDetail />} />
                <Route path="/study-plan" element={<StudyPlan />} />
                <Route path="/progress" element={<ProgressTracker />} />
              </Routes>
            </div>
          </main>
        </div>
        
        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;