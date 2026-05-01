// src/pages/Stats.jsx
import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Footer from '../components/Footer';

function Stats() {
  const [interactions, setInteractions] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('interactions');
    if (stored) {
      setInteractions(JSON.parse(stored));
    }
  }, []);

  const callCount = interactions.filter(i => i.type === 'Call').length;
  const textCount = interactions.filter(i => i.type === 'Text').length;
  const videoCount = interactions.filter(i => i.type === 'Video').length;

  const data = [
    { name: 'Call', value: callCount, color: '#10b981' },
    { name: 'Text', value: textCount, color: '#3b82f6' },
    { name: 'Video', value: videoCount, color: '#f59e0b' }
  ];

  const total = callCount + textCount + videoCount;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-grow max-w-4xl mx-auto px-6 py-12 w-full">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Friendship Analytics</h1>
        <p className="text-gray-500 mb-8">By Interaction Type</p>

        {total === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-xl">No data yet. Click Call, Text, or Video from any friend's details page.</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md flex justify-center">
            <div className="w-full max-w-lg h-96">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Stats;