import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { getSectionColor, groupBySection } from '../../utils/helpers';

const ProgressTracker = () => {
  const { items } = useSelector((state) => state.questions);
  const { mode } = useSelector((state) => state.theme);

  const textColor = mode === 'dark' ? '#E5E7EB' : '#111827';
  const gridColor = mode === 'dark' ? '#374151' : '#E5E7EB';

  // Section progress data
  const sectionData = useMemo(() => {
    const sections = groupBySection(items);
    return Object.entries(sections).map(([name, questions]) => {
      const total = questions.length;
      const completed = questions.filter(q => q.status === 'completed').length;
      return {
        name: name,
        total,
        completed,
        progress: Math.round((completed / total) * 100),
        color: getSectionColor(name),
      };
    });
  }, [items]);

  // Level distribution
  const levelData = useMemo(() => {
    const levels = {
      beginner: 0,
      intermediate: 0,
      advanced: 0,
    };
    items.forEach(q => {
      if (q.level in levels) {
        levels[q.level]++;
      }
    });
    return Object.entries(levels).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
      color: name === 'beginner' ? '#70AD47' : name === 'intermediate' ? '#FFC000' : '#FF0000',
    }));
  }, [items]);

  // Priority distribution
  const priorityData = useMemo(() => {
    const priorities = {
      high: 0,
      medium: 0,
      low: 0,
    };
    items.forEach(q => {
      if (q.priority in priorities) {
        priorities[q.priority]++;
      }
    });
    return Object.entries(priorities).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
      color: name === 'high' ? '#FF0000' : name === 'medium' ? '#FFC000' : '#70AD47',
    }));
  }, [items]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold dark:text-white">Progress Tracker</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Detailed analytics of your interview preparation
        </p>
      </div>

      {/* Section Progress */}
      <div className="bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-6 dark:text-white">Section Progress</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={sectionData} layout="vertical" margin={{ left: 100 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis type="number" domain={[0, 100]} stroke={textColor} />
            <YAxis dataKey="name" type="category" width={100} stroke={textColor} />
            <Tooltip
              contentStyle={{
                backgroundColor: mode === 'dark' ? '#1a1a2e' : '#ffffff',
                borderColor: mode === 'dark' ? '#374151' : '#E5E7EB',
                color: textColor,
              }}
            />
            <Bar dataKey="progress" radius={[0, 4, 4, 0]}>
              {sectionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color || '#4472C4'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Level Distribution */}
        <div className="bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Level Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={levelData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {levelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: mode === 'dark' ? '#1a1a2e' : '#ffffff',
                  borderColor: mode === 'dark' ? '#374151' : '#E5E7EB',
                  color: textColor,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution */}
        <div className="bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Priority Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: mode === 'dark' ? '#1a1a2e' : '#ffffff',
                  borderColor: mode === 'dark' ? '#374151' : '#E5E7EB',
                  color: textColor,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;