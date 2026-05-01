// src/components/Footer.jsx
function Footer() {
  const facebookIcon = "facebook.png"
  const instagramIcon = "instagram.png"
  const twitterIcon = "twitter.png"

  return (
    <footer className="bg-emerald-800 text-emerald-100 py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        {/* ব্র্যান্ড ও ট্যাগলাইন */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-3">KeenKeeper</h2>
          <p className="text-emerald-200 max-w-2xl mx-auto whitespace-nowrap md:whitespace-normal">
            Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
          </p>
        </div>

        {/* Social Links সেকশন */}
        <div className="text-center mb-12">
          <p className="text-emerald-200 text-sm uppercase tracking-wider mb-4">Social Links</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="w-10 h-10 bg-emerald-700 hover:bg-emerald-600 rounded-2xl flex items-center justify-center transition-colors">
              <img src={facebookIcon} alt="Facebook" className="w-5 h-5 object-contain" />
            </a>
            <a href="#" className="w-10 h-10 bg-emerald-700 hover:bg-emerald-600 rounded-2xl flex items-center justify-center transition-colors">
              <img src={instagramIcon} alt="Instagram" className="w-5 h-5 object-contain" />
            </a>
            <a href="#" className="w-10 h-10 bg-emerald-700 hover:bg-emerald-600 rounded-2xl flex items-center justify-center transition-colors">
              <img src={twitterIcon} alt="Twitter" className="w-5 h-5 object-contain" />
            </a>
          </div>
        </div>

        {/* কপিরাইট ও লিংক দুই পাশে বড় গ্যাপ সহ */}
        <div className="border-t border-emerald-700 pt-8 flex flex-wrap justify-between items-center gap-4 text-sm text-emerald-300">
          <span>© 2026 KeenKeeper. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;