import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Chapter, User, Event } from '../types';
import { motion } from 'motion/react';
import { 
  Users, 
  MapPin, 
  Building2, 
  Sparkles, 
  Calendar,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ChapterPage() {
  const { userData } = useAuth();
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [members, setMembers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChapterData = async () => {
      if (!userData?.chapterId) return;
      try {
        // Fetch chapter
        const chapterSnap = await getDocs(query(collection(db, 'chapters'), where('id', '==', userData.chapterId)));
        if (!chapterSnap.empty) {
          setChapter({ id: chapterSnap.docs[0].id, ...chapterSnap.docs[0].data() } as Chapter);
        }

        // Fetch some members
        const membersSnap = await getDocs(query(collection(db, 'users'), where('chapterId', '==', userData.chapterId), limit(8)));
        setMembers(membersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as User)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchChapterData();
  }, [userData]);

  if (loading) return <div className="p-8 text-center text-gray-400">Loading chapter...</div>;
  if (!chapter) return <div className="p-8 text-center text-gray-400">Chapter not found.</div>;

  return (
    <div className="space-y-8">
      {/* Chapter Banner */}
      <div className="bg-brand-secondary rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl shadow-brand-secondary/20">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-6 text-white/80 font-bold uppercase tracking-widest text-xs">
            <Building2 size={16} /> Official Chapter Hub
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-serif leading-tight italic">{chapter.name}</h1>
          <div className="flex flex-wrap gap-6 mb-8 text-white/90">
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-brand-accent" />
              <span className="font-medium">{chapter.institutionName} • {chapter.city}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={20} className="text-brand-accent" />
              <span className="font-medium">{members.length}+ Members</span>
            </div>
          </div>
          <p className="max-w-2xl text-lg text-white/80 leading-relaxed font-light italic">
            "{chapter.description}"
          </p>
        </div>
        
        {/* Decor */}
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[5%] w-48 h-48 bg-brand-accent/20 rounded-full blur-2xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Member Spotlights */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-bold">Chapter Directory</h2>
            <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Meet your community</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {members.map((member) => (
              <motion.div 
                key={member.id}
                whileHover={{ y: -2 }}
                className="bg-white p-6 rounded-3xl card-shadow border border-gray-50 flex items-center gap-4 group"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-paper shadow-inner shrink-0 transition-transform group-hover:scale-105">
                   <img 
                    src={member.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.id}`} 
                    alt={member.name} 
                    className="w-full h-full object-cover"
                   />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-lg truncate group-hover:text-brand-primary transition-colors">{member.name}</h4>
                  <p className="text-xs text-brand-primary font-bold uppercase tracking-wider mb-1">{member.careerStage || 'Member'}</p>
                  <p className="text-xs text-gray-400 truncate italic">"{member.bio?.slice(0, 40)}..."</p>
                </div>
                {member.role === 'chapter_lead' && (
                  <div className="text-brand-primary" title="Chapter Lead">
                    <ShieldCheck size={20} />
                  </div>
                )}
                <Link to={`/profile/${member.id}`} className="p-2 text-gray-300 hover:text-brand-primary transition-colors">
                  <ChevronRight size={20} />
                </Link>
              </motion.div>
            ))}
          </div>

          <button className="w-full py-4 bg-white border border-gray-100 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
            View Full Member Directory <Users size={18} />
          </button>
        </div>

        {/* Local Programming Sidebar */}
        <div className="space-y-8">
           <div className="bg-white p-8 rounded-[2.5rem] card-shadow border border-gray-50">
             <h3 className="font-bold mb-6 text-sm uppercase tracking-widest text-brand-primary">Chapter Leadership</h3>
             <div className="text-center">
                <div className="w-24 h-24 rounded-full border-4 border-brand-paper shadow-xl overflow-hidden mx-auto mb-4">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=lead" alt="Lead" />
                </div>
                <h4 className="text-xl font-bold mb-1">Dr. Elena Rossi</h4>
                <p className="text-sm text-gray-400 mb-6 font-medium">Chapter Founding Lead</p>
                <div className="p-4 bg-brand-paper rounded-2xl text-xs text-gray-600 italic leading-relaxed mb-6">
                  "Our chapter exists to prove that localized support networks can transform the experience of women in our institution."
                </div>
                <button className="w-full py-3 bg-brand-dark text-white rounded-xl font-bold text-sm shadow-xl hover:bg-black transition-all">
                  Contact Lead
                </button>
             </div>
           </div>

           <div className="bg-brand-accent/30 p-8 rounded-[2.5rem] border border-brand-accent/50">
              <h3 className="font-bold mb-6 text-sm uppercase tracking-widest text-brand-primary">Chapter Resources</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl">
                  <Sparkles size={18} className="text-brand-primary" />
                  <span className="text-sm font-bold truncate">Chapter Charter 2026</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/60 rounded-xl">
                  <Building2 size={18} className="text-brand-primary" />
                  <span className="text-sm font-bold truncate">Local Partner Network</span>
                </div>
              </div>
              <Link to="/career" className="block text-center mt-6 text-sm font-bold text-brand-primary hover:underline">
                Browse Career Center 
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
