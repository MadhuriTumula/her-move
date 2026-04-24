import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Resource } from '../types';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  Search, 
  ExternalLink, 
  FileText, 
  GraduationCap, 
  Layout,
  Bookmark,
  Plus
} from 'lucide-react';

const UsersIcon = ({ size }: { size: number }) => <Layout size={size} />; 

const RESOURCE_TYPES = [
  { id: 'all', label: 'All Resources', icon: Layout },
  { id: 'job', label: 'Jobs', icon: Briefcase },
  { id: 'internship', label: 'Internships', icon: GraduationCap },
  { id: 'resume_help', label: 'Resume Help', icon: FileText },
  { id: 'workshop', label: 'Workshops', icon: UsersIcon },
];

export default function CareerCenter() {
  const { userData, isChapterLead } = useAuth();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const q = activeFilter === 'all' 
          ? query(collection(db, 'resources'))
          : query(collection(db, 'resources'), where('type', '==', activeFilter));
        
        const snap = await getDocs(q);
        setResources(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Resource)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, [activeFilter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-4">
            <Briefcase size={24} />
          </div>
          <h1 className="text-3xl font-bold font-serif mb-2 italic">Career Center</h1>
          <p className="text-gray-500">
            A gateway to opportunity. Access curated jobs, internships, and professional development tools shared by your chapter community.
          </p>
        </div>
        {isChapterLead && (
          <button className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-brand-primary/20">
            <Plus size={20} /> Post Resource
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 space-y-2">
          {RESOURCE_TYPES.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setActiveFilter(type.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                  ${activeFilter === type.id 
                    ? 'bg-brand-primary text-white shadow-lg' 
                    : 'bg-white text-gray-500 hover:bg-gray-50'}`}
              >
                <Icon size={18} />
                <span className="font-bold text-sm">{type.label}</span>
              </button>
            )
          })}
        </aside>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search resources..."
              className="w-full pl-12 pr-6 py-3.5 rounded-2xl border border-gray-100 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/10"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.map((resource) => (
              <motion.div
                key={resource.id}
                layout
                className="bg-white p-6 rounded-3xl border border-gray-100 card-shadow group hover:border-brand-primary/30 transition-all flex flex-col justify-between"
              >
                <div>
                   <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-gray-50 text-[10px] font-bold uppercase tracking-widest text-gray-400 rounded-full">
                      {resource.type.replace('_', ' ')}
                    </span>
                    <button className="text-gray-300 hover:text-brand-primary">
                      <Bookmark size={18} />
                    </button>
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-brand-primary transition-colors">{resource.title}</h3>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-2">
                    {resource.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <span className="text-[10px] font-medium text-gray-400">POSTED 2 DAYS AGO</span>
                  <a 
                    href={resource.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-brand-primary font-bold text-sm flex items-center gap-1 hover:underline"
                  >
                    View <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
            {loading && <div className="text-center py-20 text-gray-400 col-span-2">Loading resources...</div>}
            {!loading && resources.length === 0 && (
              <div className="p-16 bg-white rounded-3xl border border-dashed border-gray-200 text-gray-400 text-center col-span-2">
                No resources found in this category yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
