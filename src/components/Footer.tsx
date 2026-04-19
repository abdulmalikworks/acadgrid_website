import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-20 border-t border-border bg-card/10 relative z-10 font-sans">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {/* Column 1: Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white text-xs">AG</div>
              <span className="text-xl font-bold tracking-tight">ACADGRID</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed max-w-xs">
              Transforming Education Through Intelligent Data & Workflows. Unifying student data and institutional intelligence.
            </p>
            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex items-start gap-3">
                <span>Bengaluru, India</span>
              </div>
              <div className="flex items-center gap-3">
                <a href="mailto:contact@acadgrid.com" className="hover:text-white transition-colors">contact@acadgrid.com</a>
              </div>
              <div className="flex items-center gap-3">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              </div>
            </div>
          </div>

          {/* Column 2: Pages */}
          <div>
            <h4 className="text-lg font-bold mb-6">Pages</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <p className="text-gray-400 text-sm mb-6">
              Have questions or want a demo? Reach out to our team.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-3 bg-background/50 border border-border rounded-xl text-sm focus:outline-none focus:border-accent-blue transition-colors"
                required
              />
              <button className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
          <div>© {currentYear} ACADGRID • All Rights Reserved</div>
        </div>
      </div>
    </footer>
  );
}
