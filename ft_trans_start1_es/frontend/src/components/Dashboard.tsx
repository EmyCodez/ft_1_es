import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'A', score: 12 },
  { name: 'B', score: 18 },
  { name: 'C', score: 7 },
];

export default function Dashboard() {
  return (
    <section className="mt-6 bg-white p-4 rounded shadow">
      <h2 className="text-xl font-medium mb-4">Player stats</h2>
      <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
