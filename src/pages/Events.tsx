import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, updateDoc, arrayUnion, arrayRemove, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Event } from '../types';
import { motion } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Users, 
  Plus, 
  CheckCircle2, 
  Search,
  ArrowRight
} from 'lucide-react';
import { format } from 'date-fns';

export default function Events() {
  const { userData, isChapterLead } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchEvents = async () => {
      if (!userData?.chapterId) return;
      try {
        const q = query(collection(db, 'events'), where('chapterId', '==', userData.chapterId));
        const snap = await getDocs(q);
        setEvents(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, [userData]);

  const handleRSVP = async (eventId: string, isRSVPed: boolean) => {
    if (!userData) return;
    try {
      const eventRef = doc(db, 'events', eventId);
      if (isRSVPed) {
        await updateDoc(eventRef, { rsvps: arrayRemove(userData.id) });
      } else {
        await updateDoc(eventRef, { rsvps: arrayUnion(userData.id) });
      }
      setEvents(events.map(e => {
        if (e.id === eventId) {
          return { 
            ...e, 
            rsvps: isRSVPed 
              ? e.rsvps.filter(id => id !== userData.id) 
              : [...e.rsvps, userData.id] 
          };
        }
        return e;
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const categories = ['All', 'Game Night', 'Coffee Chat', 'Career Workshop', 'Mentor Mixer', 'Community Gathering'];
  const filteredEvents = filter === 'All' ? events : events.filter(e => e.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-4">
            <CalendarIcon size={24} />
          </div>
          <h1 className="text-3xl font-bold font-serif mb-2 italic">Events</h1>
          <p className="text-gray-500">
            From game nights to career workshops, browse and join programming hosted by your chapter.
          </p>
        </div>
        {isChapterLead && (
          <button className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-brand-primary/20">
            <Plus size={20} /> Create Event
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border
              ${filter === c 
                ? 'bg-brand-primary text-white border-brand-primary shadow-lg shadow-brand-primary/10' 
                : 'bg-white text-gray-500 border-gray-100 hover:border-brand-primary/30'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event) => {
          const isRSVPed = event.rsvps?.includes(userData?.id || '');
          return (
            <motion.div
              key={event.id}
              layout
              className="bg-white rounded-[2rem] overflow-hidden card-shadow border border-gray-50 flex flex-col group"
            >
              <div className={`h-3 bg-brand-primary/10 ${event.category === 'Game Night' ? 'bg-purple-500/20' : 
                                event.category === 'Coffee Chat' ? 'bg-brand-secondary/20' : 
                                event.category === 'Career Workshop' ? 'bg-blue-500/20' : 'bg-brand-primary/20'}`} />
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                    {event.category}
                  </span>
                  {isRSVPed && (
                    <span className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full text-[10px] font-bold">
                      <CheckCircle2 size={12} /> RSVP'D
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold mb-4 group-hover:text-brand-primary transition-colors">{event.title}</h3>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <CalendarIcon size={16} className="text-brand-primary" />
                    <span>{event.dateTime?.toDate ? format(event.dateTime.toDate(), 'EEEE, MMM d • h:mm a') : 'Date TBD'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <MapPin size={16} className="text-brand-primary" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <Users size={16} className="text-brand-primary" />
                    <span>{event.rsvps?.length || 0} attending</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleRSVP(event.id, isRSVPed)}
                  className={`mt-auto w-full py-4 rounded-2xl font-bold text-sm transition-all
                    ${isRSVPed 
                      ? 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-600' 
                      : 'bg-brand-primary text-white shadow-lg shadow-brand-primary/10 hover:bg-brand-dark'}`}
                >
                  {isRSVPed ? 'Cancel RSVP' : 'Join Event'}
                </button>
              </div>
            </motion.div>
          );
        })}
        
        {loading && <div className="text-center py-20 text-gray-400 col-span-3">Loading events...</div>}
        {!loading && filteredEvents.length === 0 && (
          <div className="px-6 py-20 bg-white rounded-3xl border border-dashed border-gray-200 text-gray-400 text-center lg:col-span-3">
            No events found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
