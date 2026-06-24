import { Link } from 'react-router-dom'
import { Home, Mail, Phone, MapPin, Globe, MessageCircle, ExternalLink } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-lg font-bold text-primary">
              <Home size={22} /> NEWHOME
            </Link>
            <p className="text-sm text-muted-foreground">
              Your complete relocation platform. Move anywhere, settle faster.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-muted hover:bg-primary/10 transition-colors"><Globe size={16} /></a>
              <a href="#" className="p-2 rounded-lg bg-muted hover:bg-primary/10 transition-colors"><MessageCircle size={16} /></a>
              <a href="#" className="p-2 rounded-lg bg-muted hover:bg-primary/10 transition-colors"><ExternalLink size={16} /></a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Services</a></li>
              <li><Link to="/login" className="hover:text-foreground transition-colors">Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Housing Finder</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Moving Services</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Utility Setup</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Job Portal</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Mail size={14} /> hello@newhome.app</li>
              <li className="flex items-center gap-2"><Phone size={14} /> +91 1800-NEWHOME</li>
              <li className="flex items-center gap-2"><MapPin size={14} /> Bangalore, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NEWHOME. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
