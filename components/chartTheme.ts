import type { ChartData } from '../content/types';

// Palette from docs/art-direction.md. Series colours are distinguishable without colour too: each line also has a direct label in the legend.
export const BAR = '#8B5CF6';
export const BAR_DIM = '#4B3F9E';
export const SUCCESS = '#34D399';
export const ERROR = '#FB7185';
export const SERIES = ['#22D3EE', '#FBBF24', '#C4B5FD'];
export const AXIS_TEXT = { fill: '#E8ECFF', fontSize: 13 };
export const TOOLTIP = {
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
