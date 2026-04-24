import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, limit, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Event, Chapter, Resource } from '../types';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Users, 
  Briefcase, 
  ChevronRight, 
  Sparkles,
  ExternalLink,
  MessageSquare,
  Gamepad2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

export default function Dashboard() {
  const { userData } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!userData?.chapterId) return;
      try {
        // Fetch upcoming events
        const eventsSnap = await getDocs(query(
          collection(db, 'events'), 
          where('chapterId', '==', userData.chapterId),
          limit(2)
        ));
        setEvents(eventsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event)));

        // Fetch career spotlights
        const resourcesSnap = await getDocs(query(
          collection(db, 'resources'), 
          where('chapterId', '==', userData.chapterId),
          limit(1)
        ));
        setResources(resourcesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Resource)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [userData]);

  if (loading) return <div className="p-8 text-center text-brand-muted italic">Loading your bento board...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-min">
      {/* Welcome Card */}
      <div className="md:col-span-8 bg-white rounded-[32px] border border-brand-border p-8 md:p-10 flex flex-col justify-center relative overflow-hidden card-shadow">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-brand-primary/5 rounded-full blur-3xl text-brand-primary"></div>
        <h1 className="text-4xl md:text-5xl font-light mb-3 text-brand-dark">
          Good morning, <span className="font-bold underline decoration-brand-primary/30 underline-offset-4">{userData?.name?.split(' ')[0]}.</span>
        </h1>
        <p className="text-brand-muted max-w-md text-lg leading-relaxed">
          You're 48% through your mentorship milestone this month. Ready to play and grow today?
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="px-5 py-2 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></span>
            Next event: 4h 20m
          </span>
          <span className="px-5 py-2 bg-brand-light-gray text-brand-muted rounded-full text-xs font-bold uppercase tracking-wider">
            1 New Resource
          </span>
        </div>
      </div>

      {/* Game Zone / Her Reality */}
      <div className="md:col-span-4 md:row-span-2 bg-brand-dark text-white rounded-[32px] p-10 flex flex-col justify-between relative overflow-hidden group shadow-2xl">
        <div className="z-10">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-2 font-bold">Game Zone</p>
          <h2 className="text-4xl font-serif italic mb-4 leading-tight">Her Reality</h2>
          <p className="text-sm opacity-80 leading-relaxed font-light">
            The connection game that sparks authentic stories through play. Explore today's focus.
          </p>
        </div>
        
        <div className="relative flex justify-center py-12">
           <motion.div 
             whileHover={{ rotate: -15, y: -10 }}
             className="w-36 h-48 md:w-44 md:h-60 bg-brand-primary rounded-2xl transform -rotate-12 absolute shadow-2xl flex flex-col items-center justify-center p-6 text-center border border-white/20"
           >
              <Gamepad2 size={32} className="mb-4 opacity-50" />
              <p className="text-[10px] md:text-xs font-bold leading-tight uppercase tracking-widest">SCENARIO: Negotiating your worth</p>
           </motion.div>
           <motion.div 
             whileHover={{ rotate: 10, y: -10 }}
             className="w-36 h-48 md:w-44 md:h-60 bg-white text-brand-dark rounded-2xl transform rotate-6 shadow-2xl flex flex-col justify-center items-center p-6 text-center"
           >
              <span className="text-4xl mb-4 text-brand-primary font-serif italic">?</span>
              <p className="text-[10px] font-bold uppercase tracking-widest">Reflection Card</p>
           </motion.div>
        </div>

        <Link to="/game" className="w-full py-5 bg-brand-primary hover:bg-[#d96a1b] rounded-2xl font-bold uppercase text-[10px] tracking-widest transition-all z-10 text-center shadow-lg shadow-brand-primary/20">
          Enter Game Zone
        </Link>
      </div>

      {/* Events Calendar */}
      <div className="md:col-span-12 lg:col-span-5 bg-white rounded-[32px] border border-brand-border p-8 flex flex-col card-shadow">
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-bold uppercase text-[10px] tracking-widest text-[#8E8B84]">Upcoming Events</h3>
          <Link to="/events" className="text-[10px] font-bold text-brand-primary uppercase hover:underline">View All</Link>
        </div>
        <div className="space-y-4">
          {events.length > 0 ? events.map(event => (
            <div key={event.id} className="flex items-center gap-5 p-4 bg-brand-paper rounded-2xl border border-transparent hover:border-brand-border hover:bg-white transition-all group">
              <div className="w-14 h-14 bg-white rounded-xl border border-brand-border flex flex-col items-center justify-center leading-none shadow-sm group-hover:scale-105 transition-transform">
                <span className="text-[10px] font-bold text-brand-primary mb-1 uppercase">{event.dateTime?.toDate ? format(event.dateTime.toDate(), 'MMM') : 'OCT'}</span>
                <span className="text-2xl font-bold text-brand-dark">{event.dateTime?.toDate ? format(event.dateTime.toDate(), 'dd') : '14'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold truncate group-hover:text-brand-primary transition-colors">{event.title}</h4>
                <p className="text-[10px] text-brand-muted mt-1 font-medium">{event.location}</p>
              </div>
              <Link to="/events" className="p-2 border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white rounded-xl transition-all">
                <ChevronRight size={16} />
              </Link>
            </div>
          )) : (
            <div className="text-center py-10 text-brand-muted text-sm italic">No events scheduled.</div>
          )}
        </div>
      </div>

      {/* Mentorship Status */}
      <div className="md:col-span-12 lg:col-span-3 bg-brand-primary text-white rounded-[32px] p-8 flex flex-col justify-between shadow-xl shadow-brand-primary/10">
        <div className="flex justify-between items-start">
          <h3 className="font-bold uppercase text-[10px] tracking-widest opacity-80">Mentorship</h3>
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">✦</div>
        </div>
        <div>
          <p className="text-xs mb-1 opacity-80 font-medium italic">Matched with:</p>
          <p className="text-2xl font-bold font-serif mb-5 italic">Sarah Jenkins</p>
          <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '48%' }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-white h-full"
            />
          </div>
          <div className="flex justify-between items-center mt-3">
             <p className="text-[10px] opacity-80 font-bold uppercase tracking-wider">Next meeting in 2 days</p>
             <Link to="/mentorship" className="text-white hover:underline transition-all">
                <ChevronRight size={18} />
             </Link>
          </div>
        </div>
      </div>

      {/* Coffee Corner / Community Prompt */}
      <div className="md:col-span-12 lg:col-span-4 bg-brand-light-gray rounded-[32px] p-8 flex flex-col justify-between border border-brand-border">
        <div>
          <h3 className="font-bold uppercase text-[10px] tracking-widest text-[#8E8B84] mb-8">Weekly Prompt</h3>
          <p className="text-2xl font-serif italic leading-tight text-brand-dark mb-8">
            "What is one skill you've seen in another woman this week that you'd love to learn?"
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map(i => (
              <img 
                key={i}
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} 
                className="w-8 h-8 rounded-full bg-white border-2 border-brand-light-gray" 
                alt="Member"
              />
            ))}
          </div>
          <span className="text-[10px] font-bold text-[#8E8B84] uppercase tracking-wider">12 members joined</span>
        </div>
      </div>

      {/* Career Center Spotlight */}
      <div className="md:col-span-12 bg-white rounded-[32px] border border-brand-border p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 card-shadow mt-4">
        <div className="flex flex-col md:flex-row gap-8 items-center text-center md:text-left">
          <div className="w-24 h-24 bg-brand-paper rounded-3xl flex items-center justify-center text-5xl shadow-inner rotate-3 shrink-0">
            💼
          </div>
          <div>
            <h3 className="font-bold uppercase text-[10px] tracking-widest text-[#8E8B84] mb-3">Career Spotlight</h3>
            {resources[0] ? (
              <>
                <h4 className="text-2xl font-bold mb-1 text-brand-dark">{resources[0].title}</h4>
                <p className="text-brand-muted mb-4 font-medium italic">{resources[0].description}</p>
              </>
            ) : (
              <>
                <h4 className="text-2xl font-bold mb-1 text-brand-dark">Summer Design Leadership 2026</h4>
                <p className="text-brand-muted mb-4 font-medium italic">Exclusively for CareerReady Members</p>
              </>
            )}
            <div className="flex justify-center md:justify-start gap-6 font-bold text-[10px] tracking-widest opacity-60">
               <span className="flex items-center gap-2"><Users size={12} /> 15 APPLICANTS</span>
               <span className="flex items-center gap-2"><Calendar size={12} /> CLOSES IN 4 DAYS</span>
            </div>
          </div>
        </div>
        <Link to="/career" className="px-10 py-5 bg-brand-dark text-white rounded-2xl font-bold uppercase text-[10px] tracking-widest hover:bg-black transition-all shadow-xl shadow-black/10 text-center">
          View All Listings
        </Link>
      </div>
    </div>
  );
}
