import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FaRocket,
  FaBrain,
  FaChartLine,
  FaUsers,
  FaCheckCircle,
  FaClock,
  FaBook,
  FaStar,
  FaArrowRight,
  FaFire,
  FaGraduationCap,
  FaCode,
  FaAward,
  FaShieldAlt,
  FaHandshake,
} from "react-icons/fa";
import { motion } from "framer-motion"; // Optional - for animations

const LandingPage = () => {
  const { mode } = useSelector((state) => state.theme);
  const { stats } = useSelector((state) => state.progress);
  const { items } = useSelector((state) => state.questions);

  const totalQuestions = items?.length || 0;
  const completed = stats?.completed || 0;
  const completionRate = totalQuestions > 0 
    ? Math.round((completed / totalQuestions) * 100) 
    : 0;

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-dark-bg-100 dark:via-dark-bg-200 dark:to-dark-bg-100">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-20 lg:pb-24">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 dark:bg-blue-500/10 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 dark:bg-purple-500/10 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-400 dark:bg-pink-500/10 rounded-full blur-3xl opacity-10"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <FaFire className="w-4 h-4" />
              <span>🚀 500+ Interview Questions</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Master Your Interview
              </span>
              <br />
              <span className="dark:text-white">with Confidence</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto"
            >
              Practice with curated questions, track your progress, and ace your next technical interview with our comprehensive preparation platform.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/questions"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold text-lg w-full sm:w-auto justify-center"
              >
                <FaRocket className="w-5 h-5" />
                Start Practicing Now
                <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/dashboard"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white dark:bg-dark-bg-200 text-gray-700 dark:text-white rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold text-lg w-full sm:w-auto justify-center"
              >
                <FaChartLine className="w-5 h-5" />
                View Dashboard
              </Link>
            </motion.div>

            {/* Stats Preview */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-12 max-w-3xl mx-auto"
            >
              <div className="bg-white dark:bg-dark-bg-200 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalQuestions}+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Questions</div>
              </div>
              <div className="bg-white dark:bg-dark-bg-200 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{completed}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
              </div>
              <div className="bg-white dark:bg-dark-bg-200 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{completionRate}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Progress</div>
              </div>
              <div className="bg-white dark:bg-dark-bg-200 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats?.bookmarked || 0}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Bookmarked</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-white dark:bg-dark-bg-200">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 dark:text-white">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Interview Prep
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Everything you need to succeed in your technical interviews, all in one place.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {[
              {
                icon: FaBrain,
                title: "Curated Questions",
                description: "Hand-picked interview questions from top tech companies, organized by difficulty and topic.",
                color: "blue"
              },
              {
                icon: FaChartLine,
                title: "Track Progress",
                description: "Monitor your improvement with detailed analytics and progress tracking.",
                color: "green"
              },
              {
                icon: FaUsers,
                title: "Community Driven",
                description: "Learn from others with shared solutions and discussion forums.",
                color: "purple"
              },
              {
                icon: FaShieldAlt,
                title: "Mock Interviews",
                description: "Practice with realistic interview simulations and get instant feedback.",
                color: "orange"
              },
              {
                icon: FaHandshake,
                title: "Peer Learning",
                description: "Connect with fellow candidates and learn through collaboration.",
                color: "pink"
              },
              {
                icon: FaGraduationCap,
                title: "Expert Tips",
                description: "Get insider tips and strategies from industry professionals.",
                color: "teal"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group bg-gray-50 dark:bg-dark-bg-300 rounded-2xl p-6 sm:p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
              >
                <div className={`w-14 h-14 bg-${feature.color}-100 dark:bg-${feature.color}-900/30 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 text-${feature.color}-600 dark:text-${feature.color}-400`} />
                </div>
                <h3 className="text-xl font-semibold mb-3 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-dark-bg-100 dark:to-dark-bg-200">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <div className="bg-white dark:bg-dark-bg-200 rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">{totalQuestions}+</div>
              <div className="text-gray-600 dark:text-gray-400">Total Questions</div>
              <div className="mt-2 w-full bg-gray-200 dark:bg-dark-bg-300 rounded-full h-1.5">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="bg-white dark:bg-dark-bg-200 rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">{completed}</div>
              <div className="text-gray-600 dark:text-gray-400">Completed</div>
              <div className="mt-2 w-full bg-gray-200 dark:bg-dark-bg-300 rounded-full h-1.5">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-1.5 rounded-full" style={{ width: `${completionRate}%` }}></div>
              </div>
            </div>
            <div className="bg-white dark:bg-dark-bg-200 rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">{completionRate}%</div>
              <div className="text-gray-600 dark:text-gray-400">Progress Rate</div>
              <div className="mt-2 w-full bg-gray-200 dark:bg-dark-bg-300 rounded-full h-1.5">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-1.5 rounded-full" style={{ width: `${completionRate}%` }}></div>
              </div>
            </div>
            <div className="bg-white dark:bg-dark-bg-200 rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">{stats?.bookmarked || 0}</div>
              <div className="text-gray-600 dark:text-gray-400">Bookmarked</div>
              <div className="mt-2 w-full bg-gray-200 dark:bg-dark-bg-300 rounded-full h-1.5">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-1.5 rounded-full" style={{ width: `${(stats?.bookmarked || 0) > 0 ? Math.min((stats.bookmarked / totalQuestions) * 100, 100) : 0}%` }}></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 sm:p-12 text-center shadow-2xl"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Ace Your Interview?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Join thousands of successful candidates who prepared with our platform. Start your journey today!
              </p>
              <Link
                to="/questions"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold text-lg"
              >
                <FaRocket className="w-5 h-5" />
                Get Started Now
                <FaArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mobile Bottom Bar - Fixed */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-bg-200 shadow-2xl border-t border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between md:hidden z-50">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-xs text-gray-500 dark:text-gray-400">Progress</div>
            <div className="text-sm font-bold dark:text-white">{completionRate}%</div>
          </div>
          <div className="h-8 w-px bg-gray-300 dark:bg-gray-600"></div>
          <div className="text-center">
            <div className="text-xs text-gray-500 dark:text-gray-400">Done</div>
            <div className="text-sm font-bold text-green-500">{completed}</div>
          </div>
        </div>
        <Link
          to="/questions"
          className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          <span className="flex items-center gap-2">
            <FaBook className="w-4 h-4" />
            Study Now
          </span>
        </Link>
      </div>

      {/* Padding for mobile bottom bar */}
      <div className="h-20 md:h-0"></div>
    </div>
  );
};

export default LandingPage;