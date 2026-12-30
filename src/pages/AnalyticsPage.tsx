import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { sections } from '../data/questions';
import { useAppSelector } from '../store/hooks';
import {
  calculateProgress,
  formatMinutes,
  getSectionColor,
  getSectionShortName,
  groupBySection,
} from '../utils/helpers';

const AnalyticsPage: React.FC = () => {
  const navigate = useNavigate();
  const { items } = useAppSelector((state) => state.questions);
  const { stats } = useAppSelector((state) => state.progress);
  const { mode } = useAppSelector((state) => state.theme);

  const axisText = mode === 'dark' ? '#a8a29e' : '#57534e';
  const gridStroke = mode === 'dark' ? '#2e2b27' : '#e4dfd5';
  const tooltipBg = mode === 'dark' ? '#1b1917' : '#ffffff';
  const tooltipBorder = mode === 'dark' ? '#3a3631' : '#e4dfd5';
  const tooltipColor = mode === 'dark' ? '#f5f2eb' : '#1c1917';

  const sectionData = useMemo(() => {
    const grouped = groupBySection(items);
    return sections
      .filter((s) => s.id !== 'all')
      .map((sec) => {
        const list = grouped[sec.id as keyof typeof grouped] ?? [];
        const total = list.length;
        const completed = list.filter((q) => q.status === 'completed').length;
        const inProgress = list.filter((q) => q.status === 'in-progress').length;
        const totalMinutes = list.reduce((sum, q) => sum + q.estMinutes, 0);
        const completedMinutes = list
          .filter((q) => q.status === 'completed')
          .reduce((sum, q) => sum + q.estMinutes, 0);

        return {
          name: sec.name,
          shortName: getSectionShortName(sec.name),
          total,
          completed,
          inProgress,
          progress: calculateProgress(completed, total),
          totalMinutes,
          completedMinutes,
          color: getSectionColor(sec.name),
        };
      });
  }, [items]);

  const levelData = useMemo(() => {
    const counts = {
      beginner: 0,
      intermediate: 0,
      advanced: 0,
      'all-levels': 0,
    };
    for (const q of items) {
      counts[q.level] += 1;
    }
    return [
      { name: 'Beginner', value: counts.beginner, color: '#15803d' },
      { name: 'Intermediate', value: counts.intermediate, color: '#d97706' },
      { name: 'Advanced', value: counts.advanced, color: '#b91c1c' },
      { name: 'Cross-Level', value: counts['all-levels'], color: '#57534e' },
    ];
  }, [items]);

  const priorityData = useMemo(() => {
    const counts = { high: 0, medium: 0, low: 0 };
    for (const q of items) {
      counts[q.priority] += 1;
    }
    return [
      { name: 'High', value: counts.high, color: '#b91c1c' },
      { name: 'Medium', value: counts.medium, color: '#d97706' },
      { name: 'Low', value: counts.low, color: '#78716c' },
    ];
  }, [items]);

  const completionPct = calculateProgress(stats.completed, stats.total);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
          Progress Analytics
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          Track completion across all {sectionData.length} interview tracks (click any bar or row to practice)
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="surface-card p-4">
          <p className="text-xs text-stone-500 dark:text-stone-400">Overall Completion</p>
          <p className="text-2xl font-bold font-mono text-[#c25934] dark:text-[#de734e] mt-1 tabular-nums">
            {completionPct}%
          </p>
        </div>
        <div className="surface-card p-4">
          <p className="text-xs text-stone-500 dark:text-stone-400">Time Completed</p>
          <p className="text-2xl font-bold font-mono text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
            {formatMinutes(stats.completedMinutes)}
          </p>
        </div>
        <div className="surface-card p-4">
          <p className="text-xs text-stone-500 dark:text-stone-400">Time Remaining</p>
          <p className="text-2xl font-bold font-mono text-stone-900 dark:text-stone-100 mt-1 tabular-nums">
            {formatMinutes(stats.totalMinutes - stats.completedMinutes)}
          </p>
        </div>
        <div className="surface-card p-4">
          <p className="text-xs text-stone-500 dark:text-stone-400">Bookmarked Items</p>
          <p className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 tabular-nums">
            {stats.bookmarked}
          </p>
        </div>
      </div>

      {/* All 16 Sections Bar Chart */}
      <div className="surface-card overflow-hidden">
        <div className="artifact-header px-5 py-3">
          <h2 className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
            track-mastery-breakdown.chart
          </h2>
        </div>
        <div className="p-5 sm:p-6">
          <div className="h-[460px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sectionData}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(v: number) => `${v}%`}
                  stroke={axisText}
                  fontSize={11}
                />
                <YAxis
                  dataKey="shortName"
                  type="category"
                  width={82}
                  stroke={axisText}
                  fontSize={11}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    color: tooltipColor,
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                  formatter={(_val, _name, item) => {
                    const p = item?.payload as (typeof sectionData)[number] | undefined;
                    if (!p) return ['', ''];
                    return [`${p.progress}% (${p.completed}/${p.total})`, p.name];
                  }}
                />
                <Bar
                  dataKey="progress"
                  radius={[0, 6, 6, 0]}
                  barSize={16}
                  className="cursor-pointer"
                  onClick={(entry) => {
                    const name = (entry as unknown as { name?: string })?.name;
                    if (name) {
                      navigate(`/questions?section=${encodeURIComponent(name)}`);
                    }
                  }}
                >
                  {sectionData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Level & Priority Distributions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="surface-card p-5 sm:p-6">
          <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100 mb-4">
            Difficulty Distribution
          </h3>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={levelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {levelData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    color: tooltipColor,
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs mt-2">
            {levelData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-stone-600 dark:text-stone-300">{entry.name}</span>
                <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                  {entry.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-5 sm:p-6">
          <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100 mb-4">
            Priority Distribution
          </h3>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {priorityData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    color: tooltipColor,
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs mt-2">
            {priorityData.map((entry) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-stone-600 dark:text-stone-300">{entry.name}</span>
                <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                  {entry.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Table */}
      <div className="surface-card overflow-hidden">
        <div className="artifact-header px-5 py-3">
          <h3 className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
            section-matrix.table
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f7f5f0] dark:bg-[#161513] text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
              <tr>
                <th className="px-5 py-3 font-semibold">Section</th>
                <th className="px-4 py-3 font-semibold">Done / Total</th>
                <th className="px-4 py-3 font-semibold">In Progress</th>
                <th className="px-4 py-3 font-semibold">Est. Time</th>
                <th className="px-5 py-3 font-semibold text-right">Completion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efeae0] dark:divide-[#262320]">
              {sectionData.map((sec) => (
                <tr
                  key={sec.name}
                  onClick={() => navigate(`/questions?section=${encodeURIComponent(sec.name)}`)}
                  className="hover:bg-[#f7f5f0] dark:hover:bg-[#22201d] cursor-pointer transition"
                >
                  <td className="px-5 py-3 font-medium text-stone-900 dark:text-stone-100 flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: sec.color }}
                    />
                    {sec.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-stone-600 dark:text-stone-300 tabular-nums">
                    {sec.completed} / {sec.total}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-amber-700 dark:text-amber-400 tabular-nums">
                    {sec.inProgress}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                    {formatMinutes(sec.totalMinutes)}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex items-center gap-2.5">
                      <div className="w-20 h-1.5 rounded-full bg-[#ebe6dc] dark:bg-[#2a2723] overflow-hidden hidden sm:block">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${sec.progress}%`,
                            backgroundColor: sec.color,
                          }}
                        />
                      </div>
                      <span className="font-mono text-xs font-semibold text-stone-900 dark:text-stone-100 tabular-nums w-9 text-right">
                        {sec.progress}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
