// Home.jsx - Update the friend card section
import { useNavigate } from 'react-router-dom';
import friendsData from '../data/friends.json';
import Footer from '../components/Footer';

function Home() {
  const navigate = useNavigate();
  const friends = friendsData.friends;

  const handleFriendClick = (friendId) => {
    navigate(`/friend/${friendId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner Section */}
      <div className="bg-white pt-16 pb-20 border-b">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-4">
            Friends to keep<br />close in your life
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
          </p>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg flex items-center gap-3 mx-auto transition-all">
            + Add a Friend
          </button>
        </div>
      </div>
      {/* Summary Cards */}
      <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-10 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Total Friends", value: friends.length },
            { label: "On Track", value: friends.filter(f => f.status === "on-track").length },
            { label: "Need Attention", value: friends.filter(f => f.status === "overdue" || f.status === "almost due").length },
            { label: "Interactions This Month", value: "12" },
          ].map((card, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 text-center">
              <p className="text-4xl font-bold text-gray-900 mb-1">{card.value}</p>
              <p className="text-gray-600">{card.label}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Your Friends Section - Figma Style */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-semibold mb-10">Your Friends</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {friends.map((friend) => (
            <div
              key={friend.id}
              onClick={() => handleFriendClick(friend.id)}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all group cursor-pointer"
            >
              {/* Image */}
              <div className="flex justify-center pt-6 pb-4">
                <img
                  src={friend.picture}
                  alt={friend.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                />
              </div>
              {/* Content */}
              <div className="px-5 pb-6 text-center">
                <h3 className="font-semibold text-lg text-gray-900 mb-1">{friend.name}</h3>
                <p className="text-sm text-gray-500 mb-5">
                  {friend.days_since_contact} days ago
                </p>
                {/* Tags */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {friend.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium"
                    >
                      {tag.toUpperCase()}
                    </span>
                  ))}
                </div>
                {/* Status Badge */}
                <div className={`inline-block px-5 py-1.5 text-xs font-semibold rounded-2xl ${
                  friend.status === 'overdue'
                    ? 'bg-red-100 text-red-700'
                    : friend.status === 'almost due'
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {friend.status === 'overdue' ? 'Overdue' :
                   friend.status === 'almost due' ? 'Almost Due' : 'On Track'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;