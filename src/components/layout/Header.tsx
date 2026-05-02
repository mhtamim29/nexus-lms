import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Rocket, GraduationCap, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Primitives';
import { cn } from '@/src/lib/utils';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Courses', href: '/courses' },
    { name: 'Pricing', href: '/#pricing' },
    { name: 'About', href: '/#about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAFA]/80 backdrop-blur-md border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-[#0F0F0F] rounded flex items-center justify-center transition-transform group-hover:scale-110">
            <Rocket className="w-4 h-4 text-white" />
          </div>
          <span className="font-sans font-bold text-lg tracking-tight">nexus.lms</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className="text-sm font-medium text-[#666666] hover:text-[#0F0F0F] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/auth')}>
              Log in
            </Button>
            <Button size="sm" onClick={() => navigate('/auth')}>
              Get Started
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 rounded-md hover:bg-[#0F0F0F]/5" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={cn(
        "md:hidden absolute top-16 left-0 right-0 bg-[#FAFAFA] border-b border-[#E5E5E5] transition-all duration-300 origin-top overflow-hidden",
        isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="p-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className="text-sm font-medium text-[#666666]"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button className="w-full justify-between" onClick={() => navigate('/auth')}>
            Get Started <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#E5E5E5] py-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5" />
            <span className="font-bold">nexus</span>
          </div>
          <p className="text-sm text-[#666666] leading-relaxed">
            The next-generation LMS for teams who care about craft and high-performance learning.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#A3A3A3] mb-6">Platform</h4>
          <ul className="space-y-4 text-sm font-medium text-[#666666]">
            <li><Link to="/courses" className="hover:text-[#0F0F0F]">Courses</Link></li>
            <li><Link to="/" className="hover:text-[#0F0F0F]">Features</Link></li>
            <li><Link to="/" className="hover:text-[#0F0F0F]">Success Stories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#A3A3A3] mb-6">Resources</h4>
          <ul className="space-y-4 text-sm font-medium text-[#666666]">
            <li><Link to="/" className="hover:text-[#0F0F0F]">Blog</Link></li>
            <li><Link to="/" className="hover:text-[#0F0F0F]">Help Center</Link></li>
            <li><Link to="/" className="hover:text-[#0F0F0F]">Security</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#A3A3A3] mb-6">Company</h4>
          <ul className="space-y-4 text-sm font-medium text-[#666666]">
            <li><Link to="/" className="hover:text-[#0F0F0F]">About</Link></li>
            <li><Link to="/" className="hover:text-[#0F0F0F]">Privacy</Link></li>
            <li><Link to="/" className="hover:text-[#0F0F0F]">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-[#F3F3F3] flex justify-between items-center">
        <p className="text-xs text-[#A3A3A3]">© 2026 Nexus LMS. All rights reserved.</p>
        <div className="flex gap-6 text-[#A3A3A3]">
          {/* Social Icons Placeholder */}
        </div>
      </div>
    </footer>
  );
};
