import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Sparkles, 
  Users, 
  ChevronRight, 
  ChevronLeft,
  RotateCcw,
  Info
} from 'lucide-react';

interface GameCard {
  id: string;
  type: 'scenario' | 'fact';
  title: string;
  content: string;
  discussion?: string;
  color: string;
}

const SAMPLE_CARDS: GameCard[] = [
  {
    id: '1',
    type: 'scenario',
    title: 'The First Chair',
    content: 'You are the first woman to lead a major committee in your institution. Do you choose to model your leadership after your predecessors to build trust, or chart a new path that feels authentic to you but might face resistance?',
    discussion: 'How do we balance authenticity with institutional expectations?',
    color: 'bg-brand-primary'
  },
  {
    id: '2',
    type: 'fact',
    title: 'The Networking Gap',
    content: 'Informal networking accounts for up to 70% of professional hires. Research shows men often have more access to these informal spaces than women.',
    discussion: 'How can our chapters create "informal" but high-access spaces?',
    color: 'bg-brand-secondary'
  },
  {
    id: '3',
    type: 'scenario',
    title: 'Negotiation Nerves',
    content: 'You discover a peer is making significantly more for the same role. You want to ask for a raise but fear being perceived as "difficult" or "ungrateful."',
    discussion: 'What strategies can we use to advocate for our value while navigating bias?',
    color: 'bg-purple-600'
  },
  {
    id: '4',
    type: 'fact',
    title: 'The Multiplier Effect',
    content: 'Women who support other women are 2x more likely to reach executive roles. Success isn\'t a zero-sum game.',
    discussion: 'Who is one person you can pull up as you climb?',
    color: 'bg-blue-600'
  }
];

export default function GameZone() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  
  const nextCard = () => {
    setFlipped(false);
    setCurrentIdx((currentIdx + 1) % SAMPLE_CARDS.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setCurrentIdx((currentIdx - 1 + SAMPLE_CARDS.length) % SAMPLE_CARDS.length);
  };

  const card = SAMPLE_CARDS[currentIdx];

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Gamepad2 size={32} />
        </div>
        <h1 className="text-4xl font-bold font-serif mb-4 italic">Game Zone</h1>
        <p className="text-gray-500 text-lg">
          Welcome to Game Zone, the anchor of the Her Move experience. Discover connection through <span className="text-brand-primary font-bold italic underline">play</span>.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 py-12">
        <div className="flex-1 max-w-md w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx + (flipped ? '-back' : '-front')}
              initial={{ rotateY: flipped ? 90 : -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: flipped ? -90 : 90, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setFlipped(!flipped)}
              className={`
                aspect-[2/3] w-full rounded-[2.5rem] p-10 cursor-pointer shadow-2xl transition-all duration-300
                flex flex-col items-center justify-center text-center relative
                ${flipped ? 'bg-white text-brand-dark' : `${card.color} text-white`}
              `}
            >
              {!flipped ? (
                <>
                  <div className="mb-8 p-4 rounded-full bg-white/20">
                     {card.type === 'scenario' ? <Sparkles size={48} /> : <Info size={48} />}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] mb-4 opacity-80">
                    Her Reality • {card.type}
                  </span>
                  <h2 className="text-3xl font-bold font-serif mb-6 italic">{card.title}</h2>
                  <div className="w-12 h-1 bg-white/30 rounded-full mb-6" />
                  <p className="text-lg opacity-90 leading-relaxed">{card.content}</p>
                  
                  <div className="absolute bottom-10 flex items-center gap-2 text-xs font-bold opacity-70">
                    TAP TO REVEAL PROMPT <RotateCcw size={14} />
                  </div>
                </>
              ) : (
                <>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-brand-primary">
                    Discussion Prompt
                  </span>
                  <p className="text-2xl font-medium text-gray-700 leading-relaxed italic">
                    "{card.discussion}"
                  </p>
                  <div className="absolute bottom-10 flex items-center gap-2 text-xs font-bold text-gray-400">
                    CLICK TO SEE CARD FRONT
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-between mt-8 px-4">
            <button 
              onClick={prevCard}
              className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-lg hover:text-brand-primary active:scale-90 transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex items-center gap-1">
              {SAMPLE_CARDS.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all ${i === currentIdx ? 'w-8 bg-brand-primary' : 'w-2 bg-gray-200'}`} 
                />
              ))}
            </div>
            <button 
              onClick={nextCard}
              className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-lg hover:text-brand-primary active:scale-90 transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="flex-1 max-w-lg space-y-8">
          <div className="bg-white p-8 rounded-3xl card-shadow border border-gray-50">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
               <Info size={20} className="text-purple-500" />
               How to play Her Reality
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">1</span>
                <p className="text-gray-600">Gather 3-5 chapter members in person or via video call.</p>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">2</span>
                <p className="text-gray-600">Draw a card and read the scenario or fact aloud to the group.</p>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">3</span>
                <p className="text-gray-600">Discuss the reflection prompt—there are no right or wrong answers, only shared wisdom.</p>
              </li>
            </ul>
          </div>

          <div className="bg-brand-primary/5 p-8 rounded-3xl border border-brand-primary/10">
            <h3 className="text-xl font-bold mb-4">Host a Game Night</h3>
            <p className="text-gray-600 mb-6">
              Feeling inspired to lead? You can host an official Her Reality event for your chapter.
            </p>
            <button className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold w-full shadow-lg shadow-brand-primary/20">
              Create Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
