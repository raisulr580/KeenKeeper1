// src/pages/Timeline.jsx
import { useState, useEffect } from 'react';
import Footer from '../components/Footer';

function Timeline() {
  const [interactions, setInteractions] = useState([]);
  const [filterType, setFilterType] = useState('All'); // All, Call, Text, Video

  useEffect(() => {
    const stored = localStorage.getItem('interactions');
    if (stored) {
      setInteractions(JSON.parse(stored));
    }
  }, []);

  const getImage = (type) => {
    switch(type) {
      case 'Call': return "/images/call.png";
      case 'Text': return "/images/text.png";
      case 'Video': return "/images/video.png";
      default: return "/images/call.png";
    }
  };

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  let filtered = [...interactions];
  if (filterType !== 'All') {
    filtered = filtered.filter(item => item.type === filterType);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-grow max-w-7xl mx-auto px-8 py-12 w-full">
        <h1 className="text-5xl font-bold text-gray-900 mb-8">Timeline</h1>

        {/* Filter dropdown - Figma style */}
        <div className="mb-8 flex items-center gap-3">
          <span className="text-gray-600 font-medium">Filter timeline</span>
          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="appearance-none bg-white border border-gray-300 text-gray-700 rounded-xl px-5 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 cursor-pointer"
            >
              <option value="All">All</option>
              <option value="Call">Call</option>
              <option value="Text">Text</option>
              <option value="Video">Video</option>
            </select>
            {/* Dropdown icon (v) */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-md">
            <p className="text-gray-500 text-xl">No interactions match the filter.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filtered.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-white border border-gray-200 rounded-2xl flex items-center justify-center shadow-md">
                    <img src={getImage(item.type)} alt={item.type} className="w-12 h-12 object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-base text-gray-500">{formatDate(item.date)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Timeline;