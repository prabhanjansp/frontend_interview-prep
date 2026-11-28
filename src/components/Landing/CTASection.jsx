import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const CTASection = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-dark-100">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">
            Ready to Ace Your Interview?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Start your preparation today with our comprehensive question bank
            and smart study tools.
          </p>
          <Link
            to="/questions"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1"
          >
            Get Started Now
            <FaArrowRight className="group-hover:translate-x-1 transition" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;