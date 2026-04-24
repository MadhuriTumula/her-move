import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { 
  Layout, 
  Calendar, 
  Users, 
  Briefcase, 
  Coffee, 
  Gamepad2, 
  LogOut,
  User as UserIcon,
  Globe,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  key?: string | number;
}

const NavItem = ({ to, icon, label }: NavItemProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`relative py-2 px-1 text-sm font-medium transition-colors hover:text-brand-dark flex items-center gap-2
        ${isActive ? 'text-brand-primary' : 'text-brand-muted'}`}
    >
      <span>{label}</span>
      {isActive && (
        <motion.div 
          layoutId="nav-pill"
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-primary"
        />
      )}
    </Link>
  );
};

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const { userData } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', icon: <Layout size={18} />, label: 'Dashboard' },
    { to: '/chapter', icon: <Globe size={18} />, label: 'Chapter' },
    { to: '/events', icon: <Calendar size={18} />, label: 'Events' },
    { to: '/mentorship', icon: <Sparkles size={18} />, label: 'Mentorship' },
    { to: '/career', icon: <Briefcase size={18} />, label: 'Career' },
    { to: '/game', icon: <Gamepad2 size={18} />, label: 'Game Zone' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-brand-paper">
      {/* Top Navigation */}
      <nav className="h-20 border-b border-brand-border px-8 flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-12">
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-brand-primary rounded-full shadow-lg shadow-brand-primary/20 transition-transform group-hover:scale-110"></div>
            <span className="text-2xl font-bold tracking-tight font-serif italic text-brand-dark">her move.</span>
          </Link>
          <div className="hidden lg:flex gap-8">
            {navItems.map(item => (
              <NavItem key={item.to} {...item} />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-4 text-right">
            <div>
              <p className="text-sm font-bold text-brand-dark">{userData?.name}</p>
              <p className="text-[10px] text-brand-muted uppercase tracking-wider">
                {userData?.chapterId === 'demo-chapter' ? 'NYC Chapter' : 'Chapter Lead'} • {userData?.careerStage || 'Member'}
              </p>
            </div>
            <Link to="/profile" className="w-10 h-10 rounded-full bg-brand-light-gray border-2 border-white shadow-sm flex items-center justify-center font-bold text-brand-primary hover:scale-105 transition-all overflow-hidden">
               {userData?.photoUrl ? (
                 <img src={userData.photoUrl} alt="Avatar" className="w-full h-full object-cover" />
               ) : (
                 userData?.name?.slice(0, 2).toUpperCase() || 'ER'
               )}
            </Link>
          </div>
          
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-brand-muted"
          >
            <Menu size={24} />
          </button>

          <button 
            onClick={handleSignOut}
            className="hidden sm:flex p-2 text-brand-muted hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[60] bg-white p-8 lg:hidden flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-bold font-serif italic">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2">
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 space-y-6 text-center">
              {navItems.map(item => (
                <Link 
                  key={item.to} 
                  to={item.to} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-4 text-2xl font-bold text-brand-dark hover:text-brand-primary"
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              <Link 
                to="/profile" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-4 text-2xl font-bold text-brand-dark"
              >
                <UserIcon size={24} /> Profile
              </Link>
            </nav>
            <button 
              onClick={handleSignOut}
              className="mt-auto py-6 border-t border-brand-border flex items-center justify-center gap-4 text-xl font-bold text-red-500 underline decoration-2 underline-offset-4 shadow-none"
            >
              <LogOut size={24} /> Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 lg:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={useLocation().pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="h-12 border-t border-brand-border px-8 flex items-center justify-between bg-white text-[10px] text-brand-muted font-medium mt-auto overflow-hidden">
        <div className="flex gap-6 uppercase tracking-widest whitespace-nowrap">
          <span>© 2026 HER MOVE PROJECT</span>
          <Link to="#" className="hover:text-brand-primary transition-colors">Privacy</Link>
          <Link to="#" className="hover:text-brand-primary transition-colors">Chapter Terms</Link>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="uppercase tracking-widest hidden sm:inline">Pilot Active: </span>
          <span className="uppercase tracking-widest">{userData?.chapterId === 'demo-chapter' ? 'University College London Chapter' : 'Global Hub'}</span>
        </div>
      </footer>
    </div>
  );
};
