import React from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell, LabelList, ReferenceLine, CartesianGrid,
} from 'recharts';
import type { ChartData } from '../content/types';

// Palette from docs/art-direction.md. Series colours are distinguishable without colour too: each line also has a direct label in the legend.
export const BAR = '#8B5CF6';
export const BAR_DIM = '#4B3F9E';
export const SUCCESS = '#34D399';
export const ERROR = '#FB7185';
const SERIES = ['#22D3EE', '#FBBF24', '#C4B5FD'];
const AXIS_TEXT = { fill: '#E8ECFF', fontSize: 13 };
const TOOLTIP = {
  contentStyle: { backgroundColor: '#0B1030', color: '#E8ECFF', border: '1px solid #8B5CF6', borderRadius: '8px' },
  itemStyle: { color: '#E8ECFF' },
  labelStyle: { color: '#C4B5FD' },
};

export const chartSummary = (chart: ChartData, fullAxis: boolean): string => {
  switch (chart.type) {
    case 'bar':
      return `Bar chart of values in ${chart.unit}${chart.yStart !== undefined ? `, axis starts at ${fullAxis ? 0 : chart.yStart}` : ''}: ${chart.data.map(d => `${d.name} ${d.value}`).join(', ')}.`;
    case 'groupedBar':
      return `Grouped bar chart in ${chart.unit}: ${chart.data.map(d => `${d.name} ${chart.keys.map((k, i) => `${k} ${d.values[i]}`).join(' and ')}`).join('; ')}.`;
    case 'line':
      return `Line chart in ${chart.unit} by month: ${chart.series.map(s => `${s.name} ${s.values.map((v, i) => `${chart.labels[i]} ${v}`).join(', ')}`).join('; ')}.${chart.marker ? ` Marker after ${chart.labels[chart.marker.afterIndex]}: ${chart.marker.label}.` : ''}`;
  }
};

interface ChartViewProps {
  chart: ChartData;
  fullAxis?: boolean; // redraw a truncated-axis chart from 0
  barColor?: (name: string) => string;
  onBarClick?: (name: string) => void;
}

const ChartView: React.FC<ChartViewProps> = ({ chart, fullAxis = false, barColor, onBarClick }) => {
  const margin = { top: 16, right: 20, left: 8, bottom: 5 };

  if (chart.type === 'line') {
    const rows = chart.labels.map((label, i) => Object.fromEntries([['label', label], ...chart.series.map(s => [s.name, s.values[i]])]));
    const all = chart.series.flatMap(s => s.values);
    const lo = Math.floor(Math.min(...all, 0) / 10) * 10;
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={rows} margin={margin}>
          <CartesianGrid stroke="#8B5CF6" strokeOpacity={0.2} />
          <XAxis dataKey="label" tick={AXIS_TEXT} stroke="#8B5CF6" />
          <YAxis tick={AXIS_TEXT} stroke="#8B5CF6" domain={[lo, 'auto']} width={36} />
          <Tooltip {...TOOLTIP} formatter={(v) => [`${v} ${chart.unit}`]} />
          {chart.series.length > 1 && <Legend wrapperStyle={{ color: '#E8ECFF' }} />}
          {chart.marker && (
            <ReferenceLine x={chart.labels[chart.marker.afterIndex]} stroke="#FBBF24" strokeDasharray="4 4" label={{ value: chart.marker.label, fill: '#FBBF24', fontSize: 12, position: 'insideTopRight' }} />
          )}
          {chart.series.map((s, i) => (
            <Line key={s.name} type="monotone" dataKey={s.name} stroke={SERIES[i % SERIES.length]} strokeWidth={3} dot={{ r: 4 }} isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (chart.type === 'groupedBar') {
    const rows = chart.data.map(d => Object.fromEntries([['name', d.name], ...chart.keys.map((k, i) => [k, d.values[i]])]));
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} margin={margin}>
          <XAxis dataKey="name" tick={AXIS_TEXT} stroke="#8B5CF6" />
          <YAxis tick={AXIS_TEXT} stroke="#8B5CF6" width={36} domain={[0, 'auto']} />
          <Tooltip {...TOOLTIP} cursor={{ fill: 'rgba(139, 92, 246, 0.15)' }} formatter={(v) => [`${v} ${chart.unit}`]} />
          <Legend wrapperStyle={{ color: '#E8ECFF' }} />
          {chart.keys.map((k, i) => (
            <Bar key={k} dataKey={k} fill={SERIES[i % SERIES.length]} isAnimationActive={false}>
              <LabelList dataKey={k} position="top" fill="#E8ECFF" fontSize={13} />
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // Single series bar. With yStart: columns on a value axis that may start above 0 (a truncated axis).
  const color = (name: string) => (barColor ? barColor(name) : BAR);
  if (chart.yStart !== undefined) {
    const start = fullAxis ? 0 : chart.yStart;
    const max = Math.max(...chart.data.map(d => d.value));
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chart.data} margin={{ ...margin, top: 24 }}>
          <XAxis dataKey="name" tick={AXIS_TEXT} stroke="#8B5CF6" />
          <YAxis tick={AXIS_TEXT} stroke="#8B5CF6" width={44} domain={[start, Math.ceil(max * 1.04)]} allowDataOverflow />
          <Tooltip {...TOOLTIP} cursor={{ fill: 'rgba(139, 92, 246, 0.15)' }} formatter={(v) => [`${v} ${chart.unit}`, chart.valueLabel ?? 'Value']} />
          <Bar dataKey="value" barSize={64} isAnimationActive={false} onClick={onBarClick ? (d) => { const n = (d as unknown as { name?: string }).name; if (n) onBarClick(n); } : undefined}>
            {chart.data.map((d, i) => <Cell key={i} fill={color(d.name)} />)}
            {chart.printValues && <LabelList dataKey="value" position="top" fill="#E8ECFF" fontSize={14} fontWeight={700} />}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chart.data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="name" width={100} tick={{ fill: '#E8ECFF', fontSize: 14 }} axisLine={{ stroke: '#8B5CF6', strokeOpacity: 0.5 }} tickLine={false} />
        <Tooltip {...TOOLTIP} cursor={{ fill: 'rgba(139, 92, 246, 0.15)' }} formatter={(v) => [`${v} ${chart.unit}`, chart.valueLabel ?? 'Value']} />
        <Bar dataKey="value" barSize={30} radius={[0, 4, 4, 0]} cursor="pointer" onClick={onBarClick ? (d) => { const n = (d as unknown as { name?: string }).name; if (n) onBarClick(n); } : undefined}>
          {chart.data.map((d, i) => <Cell key={i} fill={color(d.name)} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ChartView;
