// src/pages/FriendDetails.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import friendsData from '../data/friends.json';
import Footer from '../components/Footer';

function FriendDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const friend = friendsData.friends.find(f => f.id === parseInt(id));
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  if (!friend) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">বন্ধু পাওয়া যায়নি</h2>
          <button onClick={() => navigate('/')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-semibold">হোমে ফিরুন</button>
        </div>
      </div>
    );
  }

  const getStatusBadge = () => {
    if (friend.status === 'overdue') return { text: 'Overdue', bg: 'bg-red-100', textColor: 'text-red-700' };
    if (friend.status === 'almost due') return { text: 'Almost Due', bg: 'bg-orange-100', textColor: 'text-orange-700' };
    return { text: 'On Track', bg: 'bg-emerald-100', textColor: 'text-emerald-700' };
  };
  const statusBadge = getStatusBadge();

  const calculateNextDue = (daysSince) => {
    const today = new Date();
    const lastContact = new Date();
    lastContact.setDate(today.getDate() - daysSince);
    const nextDue = new Date(lastContact);
    nextDue.setDate(lastContact.getDate() + 30);
    return nextDue.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  const goalDays = 30;
  const nextDue = calculateNextDue(friend.days_since_contact);

  const callImageUrl = "/images/call.png";
  const textImageUrl = "/images/text.png";
  const videoImageUrl = "/images/video.png";

  const saveInteraction = (type) => {
    const interaction = {
      id: Date.now(),
      friendId: friend.id,
      friendName: friend.name,
      type: type,
      date: new Date().toISOString(),
      title: `${type} with ${friend.name}`
    };
    const existing = localStorage.getItem('interactions');
    let interactions = existing ? JSON.parse(existing) : [];
    interactions.unshift(interaction);
    localStorage.setItem('interactions', JSON.stringify(interactions));
    setToastMessage(`${type} logged with ${friend.name} on ${new Date().toLocaleDateString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {toastMessage && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium">
          {toastMessage}
        </div>
      )}

      <div className="flex-grow max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col md:flex-row">
            
            {/* বাম কলাম - নতুন ক্রম */}
            <div className="md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-gray-100 text-center">
              {/* প্রোফাইল ছবি */}
              <div className="flex justify-center mb-4">
                <img src={friend.picture} alt={friend.name} className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md" />
              </div>
              
              {/* নাম */}
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{friend.name}</h2>
              
              {/* স্ট্যাটাস ব্যাজ (Overdue, Almost Due, On Track) */}
              <div className="flex items-center justify-center mb-4">
                <span className={`inline-block px-4 py-1.5 text-sm font-semibold rounded-2xl ${statusBadge.bg} ${statusBadge.textColor}`}>
                  {statusBadge.text}
                </span>
              </div>
              
              {/* ট্যাগ (COLLEGE, CLOSE FRIEND - সবুজ ব্যাকগ্রাউন্ড) */}
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {friend.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
                    {tag.toUpperCase()}
                  </span>
                ))}
              </div>
              
              {/* বায়ো */}
              <div className="bg-gray-50 rounded-2xl p-4 mb-4 text-center">
                <p className="text-gray-700 text-sm italic">"{friend.bio || 'Former colleague, great mentor'}"</p>
              </div>
              
              {/* Preferred email */}
              <div className="flex items-center justify-center gap-2 text-sm mb-6">
                <span className="text-gray-500">Preferred:</span>
                <span className="text-gray-700 font-medium">email</span>
                <button className="text-emerald-600 text-xs hover:underline">Edit</button>
              </div>
              
              {/* Snooze, Archive, Delete বাটন */}
              <div className="flex flex-col gap-3 mt-4">
                <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-2xl font-medium text-sm transition-all w-full text-center">Snooze 2 Weeks</button>
                <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-2xl font-medium text-sm transition-all w-full text-center">Archive</button>
                <button className="bg-white border border-red-200 hover:bg-red-50 text-red-600 px-5 py-2.5 rounded-2xl font-medium text-sm transition-all w-full text-center">Delete</button>
              </div>
            </div>
            
            {/* ডান কলাম - আগের মতো অপরিবর্তিত */}
            <div className="md:w-1/2 p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white border border-gray-100 rounded-2xl p-3 text-center shadow-sm">
                  <p className="text-3xl font-bold text-gray-900">{friend.days_since_contact}</p>
                  <p className="text-xs text-gray-500 uppercase mt-1">Days Since Contact</p>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl p-3 text-center shadow-sm">
                  <p className="text-3xl font-bold text-gray-900">{goalDays}</p>
                  <p className="text-xs text-gray-500 uppercase mt-1">Goal (Days)</p>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl p-3 text-center shadow-sm">
                  <p className="text-lg font-bold text-gray-900">{nextDue}</p>
                  <p className="text-xs text-gray-500 uppercase mt-1">Next Due</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800">Relationship Goal</span>
                  <button className="text-emerald-600 text-sm hover:underline">Edit</button>
                </div>
                <p className="text-sm text-gray-600">Connect every {goalDays} days</p>
              </div>
              <div className="mb-6">
                <button className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-5 py-3 rounded-2xl font-medium text-sm transition-all">Quick Check-In</button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <button onClick={() => saveInteraction('Call')} className="flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-2xl py-3 shadow-sm hover:bg-gray-50 transition-colors">
                  <img src={callImageUrl} alt="Call" className="w-10 h-10 object-contain" />
                  <span className="text-xs font-medium text-gray-700">Call</span>
                </button>
                <button onClick={() => saveInteraction('Text')} className="flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-2xl py-3 shadow-sm hover:bg-gray-50 transition-colors">
                  <img src={textImageUrl} alt="Text" className="w-10 h-10 object-contain" />
                  <span className="text-xs font-medium text-gray-700">Text</span>
                </button>
                <button onClick={() => saveInteraction('Video')} className="flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-2xl py-3 shadow-sm hover:bg-gray-50 transition-colors">
                  <img src={videoImageUrl} alt="Video" className="w-10 h-10 object-contain" />
                  <span className="text-xs font-medium text-gray-700">Video</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default FriendDetails;