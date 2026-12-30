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
import { useAppSelector } from '../../store/hooks';
import { getSectionColor, getSectionShortName } from '../../utils/helpers';

const ProgressChart: React.FC = () => {
  const navigate = useNavigate();
  const { items } = useAppSelector((state) => state.questions);
  const { mode } = useAppSelector((state) => state.theme);

  const axisText = mode === 'dark' ? '#a8a29e' : '#57534e';
  const gridStroke = mode === 'dark' ? '#2e2b27' : '#e4dfd5';
  const tooltipBg = mode === 'dark' ? '#1b1917' : '#ffffff';
  const tooltipBorder = mode === 'dark' ? '#3a3631' : '#e4dfd5';
  const tooltipColor = mode === 'dark' ? '#f5f2eb' : '#1c1917';

  const statusData = useMemo(() => {
    let completed = 0;
    let inProgress = 0;
    let notStarted = 0;

    for (const q of items) {
      if (q.status === 'completed') completed++;
      else if (q.status === 'in-progress') inProgress++;
      else notStarted++;
    }

    return [
      { name: 'Completed', value: completed, color: '#15803d' },
      { name: 'In Progress', value: inProgress, color: '#d97706' },
      { name: 'Not Started', value: notStarted, color: mode === 'dark' ? '#3a3631' : '#d6d0c4' },
    ];
  }, [items, mode]);

  const sectionData = useMemo(() => {
    const map = new Map<string, { total: number; completed: number }>();
    for (const q of items) {
      const entry = map.get(q.section) ?? { total: 0, completed: 0 };
      entry.total += 1;
      if (q.status === 'completed') entry.completed += 1;
      map.set(q.section, entry);
    }

    return Array.from(map.entries())
      .map(([section, data]) => ({
        section,
        shortName: getSectionShortName(section),
        total: data.total,
        completed: data.completed,
        progress: data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0,
        color: getSectionColor(section),
      }))
      .sort((a, b) => b.progress - a.progress || b.total - a.total)
      .slice(0, 8);
  }, [items]);

  if (!items.length) {
    return (
      <div className="surface-card p-6 text-center text-sm text-stone-500 dark:text-stone-400">
        No question data available.
      </div>
    );
  }

  return (
    <div className="surface-card overflow-hidden">
      <div className="artifact-header px-5 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#c25934] dark:bg-[#de734e]" />
          <h3 className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
            progress-overview.chart
          </h3>
        </div>
        <button
          type="button"
          onClick={() => navigate('/progress')}
          className="text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline"
        >
          Full analytics →
        </button>
      </div>

      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 min-w-0">
            <div className="h-[210px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {statusData.map((entry) => (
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
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs mt-1">
              {statusData.map((entry) => (
                <div key={entry.name} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-stone-600 dark:text-stone-300">
                    {entry.name}
                  </span>
                  <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                    {entry.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 min-w-0">
            <div className="h-[245px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={sectionData}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={gridStroke}
                    horizontal={false}
                  />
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
                    width={76}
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
                    formatter={(_value, _name, item) => {
                      const payload = item?.payload as
                        | { completed: number; total: number; progress: number; section: string }
                        | undefined;
                      if (!payload) return ['', ''];
                      return [
                        `${payload.progress}% (${payload.completed}/${payload.total})`,
                        payload.section,
                      ];
                    }}
                  />
                  <Bar
                    dataKey="progress"
                    radius={[0, 6, 6, 0]}
                    barSize={16}
                    className="cursor-pointer"
                    onClick={(entry) => {
                      const section = (entry as unknown as { section?: string })?.section;
                      if (section) {
                        navigate(`/questions?section=${encodeURIComponent(section)}`);
                      }
                    }}
                  >
                    {sectionData.map((entry) => (
                      <Cell key={entry.section} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;
