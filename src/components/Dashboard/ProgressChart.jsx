import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getSectionColor } from '../../utils/helpers';

const ProgressChart = () => {
  const { items } = useSelector((state) => state.questions);
  const { mode } = useSelector((state) => state.theme);

  const textColor = mode === 'dark' ? '#f1f5f9' : '#0f172a';
  const gridColor = mode === 'dark' ? '#334155' : '#e2e8f0';
  const tooltipBg = mode === 'dark' ? '#1e293b' : '#ffffff';
  const tooltipBorder = mode === 'dark' ? '#334155' : '#e2e8f0';

  // Prepare data for pie chart
  const statusData = useMemo(() => {
    if (!items || !Array.isArray(items)) {
      return [
        { name: 'Completed', value: 0, color: '#22c55e' },
        { name: 'In Progress', value: 0, color: '#eab308' },
        { name: 'Not Started', value: 0, color: '#94a3b8' },
      ];
    }
    
    const statuses = {
      completed: 0,
      'in-progress': 0,
      'not-started': 0,
    };
    
    items.forEach((q) => {
      if (q && q.status) {
        statuses[q.status] = (statuses[q.status] || 0) + 1;
      }
    });
    
    return [
      { name: 'Completed', value: statuses.completed || 0, color: '#22c55e' },
      { name: 'In Progress', value: statuses['in-progress'] || 0, color: '#eab308' },
      { name: 'Not Started', value: statuses['not-started'] || 0, color: '#94a3b8' },
    ];
  }, [items]);

  // Prepare data for bar chart
  const sectionData = useMemo(() => {
    if (!items || !Array.isArray(items)) {
      return [];
    }
    
    const sections = {};
    items.forEach((q) => {
      if (!q) return;
      if (!sections[q.section]) {
        sections[q.section] = { total: 0, completed: 0 };
      }
      sections[q.section].total++;
      if (q.status === 'completed') {
        sections[q.section].completed++;
      }
    });
    
    return Object.entries(sections).map(([name, data]) => ({
      name: name.length > 15 ? name.slice(0, 15) + '...' : name,
      fullName: name,
      total: data.total || 0,
      completed: data.completed || 0,
      progress: data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0,
      color: getSectionColor(name) || '#3b82f6',
    }));
  }, [items]);

  // If no data, show empty state
  if (!items || items.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-primary mb-4">Progress Overview</h3>
        <div className="text-center py-8">
          <p className="text-muted">No data available yet</p>
          <p className="text-sm text-muted/70">Start answering questions to see progress</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-primary mb-4">Progress Overview</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div>
          <h4 className="text-sm font-medium text-muted mb-3">Status Distribution</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => 
                  percent > 0 ? `${name} ${(percent * 100).toFixed(0)}%` : ''
                }
                labelLine={false}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  color: textColor,
                  borderRadius: '8px',
                  padding: '8px 12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div>
          <h4 className="text-sm font-medium text-muted mb-3">Section Progress</h4>
          {sectionData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={sectionData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                <XAxis type="number" domain={[0, 100]} stroke={textColor} fontSize={11} />
                <YAxis dataKey="name" type="category" width={70} stroke={textColor} fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    color: textColor,
                    borderRadius: '8px',
                    padding: '8px 12px',
                  }}
                  formatter={(value) => [`${value}%`, 'Progress']}
                />
                <Bar dataKey="progress" radius={[0, 4, 4, 0]}>
                  {sectionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted">No section data available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;