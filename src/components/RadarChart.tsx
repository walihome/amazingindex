import { Radar, RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface Props {
  data: {
    innovation: number;
    utility: number;
    potential: number;
    tech: number;
  };
}

export function RadarChart({ data }: Props) {
  const chartData = [
    { subject: 'Innovation', A: data.innovation, fullMark: 100 },
    { subject: 'Utility', A: data.utility, fullMark: 100 },
    { subject: 'Potential', A: data.potential, fullMark: 100 },
    { subject: 'Tech Depth', A: data.tech, fullMark: 100 },
  ];

  return (
    <ResponsiveContainer width="100%" height={200}>
      <RechartsRadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 10 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
        <Radar name="Score" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.4} />
      </RechartsRadarChart>
    </ResponsiveContainer>
  );
}
