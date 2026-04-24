import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { User, MentorshipRequest } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  Filter, 
  User as UserIcon,
  MessageCircle,
  Clock,
  CheckCircle2,
  X
} from 'lucide-react';

export default function Mentorship() {
  const { userData } = useAuth();
  const [mentors, setMentors] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<User | null>(null);
  const [requestTopic, setRequestTopic] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const q = query(collection(db, 'users'), where('mentorAvailable', '==', true));
        const snap = await getDocs(q);
        setMentors(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as User)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMentors();
  }, []);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData || !selectedMentor) return;
    
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'mentorshipRequests'), {
        requesterUserId: userData.id,
        mentorUserId: selectedMentor.id,
        topic: requestTopic,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setSelectedMentor(null);
        setRequestTopic('');
      }, 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredMentors = mentors.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.interests?.some(i => i.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="w-12 h-12 bg-brand-primary/10 text-brand-primary rounded-xl flex items-center justify-center mb-4">
            <Sparkles size={24} />
          </div>
          <h1 className="text-3xl font-bold font-serif mb-2 italic">Mentorship Board</h1>
          <p className="text-gray-500">
            Connecting women at different stages for guidance, wisdom, and professional advocacy.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by name, expertise, or interest..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-6 py-4 rounded-2xl border border-gray-100 bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 shadow-sm transition-all"
          />
        </div>
        <button className="px-6 py-4 rounded-2xl border border-gray-100 bg-white flex items-center gap-2 font-bold text-gray-500 hover:text-brand-primary transition-all">
          <Filter size={20} /> Filters
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading mentors...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map((mentor) => (
            <motion.div
              key={mentor.id}
              layout
              className="bg-white rounded-[2rem] p-8 card-shadow border border-gray-50 flex flex-col items-center text-center group hover:border-brand-primary/30 transition-all"
            >
              <div className="w-24 h-24 rounded-full border-4 border-brand-paper shadow-inner overflow-hidden mb-6 group-hover:scale-105 transition-transform">
                <img 
                  src={mentor.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${mentor.id}`} 
                  alt={mentor.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">{mentor.name}</h3>
              <p className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-4">
                {mentor.careerStage?.replace('_', ' ') || 'Member'}
              </p>
              <p className="text-sm text-gray-500 mb-6 line-clamp-3 leading-relaxed">
                {mentor.bio || "Passionate about supporting others and growing together in our chapter's journey."}
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {(mentor.interests || ['Leadership', 'Tech']).slice(0, 3).map(i => (
                  <span key={i} className="px-3 py-1 bg-gray-50 text-gray-500 rounded-full text-[10px] font-bold uppercase tracking-wider">{i}</span>
                ))}
              </div>

              <button 
                onClick={() => setSelectedMentor(mentor)}
                className="w-full py-4 rounded-2xl bg-brand-primary text-white font-bold text-sm shadow-lg shadow-brand-primary/10 hover:bg-brand-dark transition-all"
              >
                Request Mentorship
              </button>
            </motion.div>
          ))}
          {filteredMentors.length === 0 && (
            <div className="px-6 py-20 bg-white rounded-3xl border border-dashed border-gray-200 text-gray-400 text-center lg:col-span-3">
              No mentors found matching your search.
            </div>
          )}
        </div>
      )}

      {/* Request Modal */}
      <AnimatePresence>
        {selectedMentor && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => !submitting && setSelectedMentor(null)}
              className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-lg rounded-[2.5rem] p-10 relative z-10 shadow-2xl overflow-hidden"
            >
               {success ? (
                 <div className="text-center py-10 scale-110">
                   <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                     <CheckCircle2 size={40} />
                   </div>
                   <h2 className="text-2xl font-bold mb-2">Request Sent!</h2>
                   <p className="text-gray-500">We've notified {selectedMentor.name}. They will review your request soon.</p>
                 </div>
               ) : (
                 <>
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h2 className="text-2xl font-bold">Request Mentorship</h2>
                      <p className="text-sm text-gray-500 mt-1">Connect with <span className="font-bold text-brand-primary">{selectedMentor.name}</span></p>
                    </div>
                    <button onClick={() => setSelectedMentor(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                      <X size={20} />
                    </button>
                  </div>

                  <form onSubmit={handleRequest} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold mb-2">What would you like support with?</label>
                      <textarea 
                        required
                        value={requestTopic}
                        onChange={(e) => setRequestTopic(e.target.value)}
                        className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 min-h-[150px] focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                        placeholder="E.g. Career transition advice, resume review, or learning more about leadership in tech..."
                      />
                    </div>

                    <div className="flex items-center gap-4 py-4 px-6 bg-brand-primary/5 rounded-2xl">
                      <Clock size={20} className="text-brand-primary shrink-0" />
                      <p className="text-xs text-gray-600">The mentor usually responds within 3-5 days. You will be notified in your dashboard.</p>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button 
                        type="button"
                        onClick={() => setSelectedMentor(null)}
                        className="flex-1 py-4 border-2 border-gray-100 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-all"
                      >
                        Cancel
                      </button>
                      <button 
                        disabled={submitting}
                        className="flex-1 py-4 bg-brand-primary text-white rounded-xl font-bold shadow-lg shadow-brand-primary/20 hover:scale-[1.02] transition-all disabled:opacity-50"
                      >
                        {submitting ? 'Sending...' : 'Send Request'}
                      </button>
                    </div>
                  </form>
                 </>
               )}

               {/* Background Deco */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl -z-10" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
