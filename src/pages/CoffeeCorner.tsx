import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Coffee, 
  MessageSquare, 
  Users, 
  Lightbulb, 
  Heart,
  Search,
  Plus
} from 'lucide-react';

interface Prompt {
  id: string;
  category: 'career' | 'personal' | 'icebreaker';
  topic: string;
  author: string;
}

const SAMPLE_PROMPTS: Prompt[] = [
  { id: '1', category: 'career', topic: 'What is one "invisible" skill you use every day but never put on your resume?', author: 'Maya S.' },
  { id: '2', category: 'personal', topic: 'How do you define "success" on your own terms, away from traditional metrics?', author: 'Sarah J.' },
  { id: '3', category: 'icebreaker', topic: 'If you could have a 1-hour coffee chat with any woman leader, who would it be?', author: 'Her Move Team' },
  { id: '4', category: 'career', topic: 'What is a piece of feedback you received that felt hard at the time but helped you grow?', author: 'Elena D.' },
  { id: '5', category: 'personal', topic: 'Where do you find your moments of "rest as resistance" in a busy week?', author: 'Amara K.' },
];

export default function CoffeeCorner() {
  const [activeTab, setActiveTab] = useState<'all' | 'career' | 'personal' | 'icebreaker'>('all');

  const filteredPrompts = activeTab === 'all' 
    ? SAMPLE_PROMPTS 
    : SAMPLE_PROMPTS.filter(p => p.category === activeTab);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="w-12 h-12 bg-brand-secondary/10 text-brand-secondary rounded-xl flex items-center justify-center mb-4">
            <Coffee size={24} />
          </div>
          <h1 className="text-3xl font-bold font-serif mb-2 italic">Coffee Corner</h1>
          <p className="text-gray-500">
            A low-pressure space for daily conversation, finding your people, and building relationships through meaningful dialogue.
          </p>
        </div>
        <button className="bg-brand-secondary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-brand-secondary/20 whitespace-nowrap">
          <Plus size={20} /> Suggest a Prompt
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar">
        {['all', 'career', 'personal', 'icebreaker'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-4 text-sm font-bold capitalize transition-all relative
              ${activeTab === tab ? 'text-brand-secondary' : 'text-gray-400 hover:text-gray-600'}`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-1 bg-brand-secondary rounded-t-full" 
              />
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrompts.map((prompt) => (
          <motion.div
            key={prompt.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-[2rem] card-shadow border border-gray-50 flex flex-col justify-between group hover:border-brand-secondary/30 transition-all"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center
                  ${prompt.category === 'career' ? 'bg-blue-50 text-blue-500' : 
                    prompt.category === 'personal' ? 'bg-pink-50 text-pink-500' : 'bg-orange-50 text-orange-500'}`}
                >
                  {prompt.category === 'career' ? <Lightbulb size={16} /> : 
                   prompt.category === 'personal' ? <Heart size={16} /> : <MessageSquare size={16} />}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{prompt.category}</span>
              </div>
              <p className="text-xl font-medium leading-relaxed mb-6 group-hover:text-brand-secondary transition-colors italic">
                "{prompt.topic}"
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-100 border border-white" />
                <span className="text-xs text-gray-500">Shared by <span className="font-bold">{prompt.author}</span></span>
              </div>
              <button className="text-brand-secondary hover:scale-110 transition-transform">
                <MessageSquare size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Social Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8">
        <div className="bg-brand-secondary rounded-[2.5rem] p-10 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4 font-serif">Member Spotlight</h3>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full border-4 border-white/20 overflow-hidden shrink-0">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=amina" alt="Member" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-xl font-bold">Amina Chen</h4>
                <p className="text-white/70 text-sm mb-4">Chapter: University of Lead • 3rd Year</p>
                <p className="text-sm italic">"Join me for a virtual coffee tomorrow at 10 AM to chat about intern applications!"</p>
              </div>
            </div>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="bg-brand-accent p-10 rounded-[2.5rem] border border-brand-accent/50 flex flex-col justify-center">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Users size={24} className="text-brand-primary" />
            Quick Connections
          </h3>
          <p className="text-gray-700 mb-6">Want to be matched with someone for a 15-min chat this week?</p>
          <button className="bg-brand-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-primary/20 hover:scale-105 transition-all">
            Find a Coffee Buddy
          </button>
        </div>
      </div>
    </div>
  );
}
