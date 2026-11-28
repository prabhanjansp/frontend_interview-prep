import React from 'react';
import { 
  FaChartLine, 
  FaFilter, 
  FaBookmark, 
  FaMoon, 
  FaMobile,
  FaRocket,
  FaBrain,
  FaUsers,
} from 'react-icons/fa';

const features = [
  {
    icon: <FaChartLine className="w-6 h-6" />,
    title: "Progress Tracking",
    description: "Track your progress across all sections with detailed analytics and visual charts.",
    color: "blue",
  },
  {
    icon: <FaFilter className="w-6 h-6" />,
    title: "Smart Filtering",
    description: "Filter questions by section, difficulty, priority, and status to focus on what matters.",
    color: "purple",
  },
  {
    icon: <FaBookmark className="w-6 h-6" />,
    title: "Bookmark & Notes",
    description: "Save important questions and add personal notes for better retention.",
    color: "green",
  },
  {
    icon: <FaMoon className="w-6 h-6" />,
    title: "Dark Mode",
    description: "Study comfortably in any lighting condition with full dark mode support.",
    color: "indigo",
  },
  {
    icon: <FaMobile className="w-6 h-6" />,
    title: "Responsive Design",
    description: "Access your study materials on any device - desktop, tablet, or mobile.",
    color: "red",
  },
  {
    icon: <FaRocket className="w-6 h-6" />,
    title: "Performance Optimized",
    description: "Lightning-fast performance with optimized rendering and lazy loading.",
    color: "orange",
  },
  {
    icon: <FaBrain className="w-6 h-6" />,
    title: "Smart Study Plan",
    description: "8-week structured plan covering all topics from beginner to advanced.",
    color: "pink",
  },
  {
    icon: <FaUsers className="w-6 h-6" />,
    title: "Community Driven",
    description: "Regularly updated with real interview questions from top companies.",
    color: "teal",
  },
];

const FeaturesSection = () => {
  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
      purple: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
      green: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
      indigo: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
      red: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
      orange: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
      pink: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
      teal: "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
    };
    return colors[color] || colors.blue;
  };

  return (
    <section className="py-20 bg-white dark:bg-dark-200">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Comprehensive features designed to make your interview preparation
            efficient and effective.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gray-50 dark:bg-dark-300 p-6 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
            >
              <div className={`w-12 h-12 rounded-xl ${getColorClasses(feature.color)} flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;