import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaPlay, FaGithub,FaCheckCircle,FaClock,FaBook   } from "react-icons/fa";

const HeroSection = () => {
  const { mode } = useSelector((state) => state.theme);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-dark-200 dark:via-dark-300 dark:to-dark-400 py-20">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              500+ Interview Questions
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Master Frontend
              </span>
              <br />
              <span className="dark:text-white text-gray-900">
                Interview Prep
              </span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              Your complete preparation platform with 535+ curated questions,
              progress tracking, and personalized study plans.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link
                to="/questions"
                className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
              >
                <FaPlay className="group-hover:scale-110 transition" />
                Start Learning
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white dark:bg-dark-200 text-gray-700 dark:text-gray-200 rounded-xl font-semibold border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 flex items-center gap-2"
              >
                <FaGithub />
                GitHub
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <FaCheckCircle className="text-green-500" />
                <span>16 Topics Covered</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <FaClock className="text-blue-500" />
                <span>Estimated 80 hours</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <FaBook className="text-purple-500" />
                <span>All Levels</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="flex-1 grid grid-cols-2 gap-4 max-w-lg w-full">
            <div className="bg-white/80 dark:bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition duration-300">
              <div className="text-3xl font-bold text-blue-600">535+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Questions
              </div>
            </div>
            <div className="bg-white/80 dark:bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition duration-300">
              <div className="text-3xl font-bold text-green-600">16</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Sections
              </div>
            </div>
            <div className="bg-white/80 dark:bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition duration-300">
              <div className="text-3xl font-bold text-purple-600">100%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Free
              </div>
            </div>
            <div className="bg-white/80 dark:bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 hover:scale-105 transition duration-300">
              <div className="text-3xl font-bold text-orange-500">8</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Weeks Plan
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
