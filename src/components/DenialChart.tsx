import React, { useMemo, useCallback } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';

interface Props {
  data: any[];
  activeDepartment?: string;
}

const COLORS = ['#0052FF', '#1B73E8', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'];

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, value, percent } = props;
  return (
    <g>
      <text x={cx} y={cy - 12} textAnchor="middle" fill="#0A0B0D" fontSize={16} fontFamily="Inter" fontWeight={600}>
        {payload.department}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="#4B5563" fontSize={13} fontFamily="JetBrains Mono">
        ${value.toLocaleString()}
      </text>
      <text x={cx} y={cy + 32} textAnchor="middle" fill="#6B7280" fontSize={11} fontFamily="JetBrains Mono">
        {(percent * 100).toFixed(1)}%
      </text>
      <Sector
        cx={cx} cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx} cy={cy}
        innerRadius={innerRadius - 4}
        outerRadius={innerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

export default function DenialChart({ data, activeDepartment }: Props) {
  const chartData = useMemo(() => {
    const totals: Record<string, number> = {};
    for (const d of data) {
      totals[d.department] = (totals[d.department] || 0) + d.amount;
    }
    return Object.entries(totals)
      .map(([department, total]) => ({ department, total: Math.round(total * 100) / 100 }))
      .sort((a, b) => b.total - a.total);
  }, [data]);

  const isActive = activeDepartment && activeDepartment !== 'All';

  const activeIndex = useMemo(() => {
    if (!isActive) return -1;
    return chartData.findIndex(d => d.department === activeDepartment);
  }, [chartData, activeDepartment, isActive]);

  const renderLabel = useCallback(({ cx, cy, midAngle, outerRadius, department, index }: any) => {
    if (isActive && index === activeIndex) return null;
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 20;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      <text
        x={x} y={y}
        textAnchor={x > cx ? 'start' : 'end'}
        fill={isActive && index !== activeIndex ? '#9CA3AF' : '#4B5563'}
        fontSize={11}
        fontFamily="Inter"
        style={{ transition: 'fill 150ms' }}
      >
        {department}
      </text>
    );
  }, [activeIndex, isActive]);

  return (
    <section aria-label="Denial breakdown chart" className="bg-white rounded-2xl border border-cb-gray-100 p-6">
      <h2 className="text-base font-semibold text-cb-dark mb-4">Denial Breakdown</h2>
      {chartData.length === 0 ? (
        <p className="text-cb-gray-500 text-sm py-12 text-center">No data to display.</p>
      ) : (
        <ResponsiveContainer width="100%" height={360}>
          <PieChart role="img" aria-label="Pie chart of denial amounts by department">
            <Pie
              data={chartData}
              dataKey="total"
              nameKey="department"
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={130}
              paddingAngle={2}
              isAnimationActive={false}
              activeIndex={activeIndex >= 0 ? activeIndex : undefined}
              activeShape={renderActiveShape}
              label={renderLabel}
              labelLine={false}
            >
              {chartData.map((entry, i) => (
                <Cell
                  key={entry.department}
                  fill={COLORS[i % COLORS.length]}
                  opacity={isActive && activeIndex !== i ? 0.3 : 1}
                  stroke="none"
                  style={{ transition: 'opacity 150ms' }}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0A0B0D',
                border: 'none',
                borderRadius: '12px',
                padding: '10px 14px',
                boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
              }}
              itemStyle={{ color: '#fff', fontSize: 13, fontFamily: 'JetBrains Mono' }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Total']}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}
