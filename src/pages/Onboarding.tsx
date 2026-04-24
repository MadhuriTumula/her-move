import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, updateDoc, getDocs, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { UserRole, CareerStage, Chapter } from '../types';
import { Check, ChevronRight } from 'lucide-react';

export default function Onboarding() {
  const { userData, refreshUserData } = useAuth();
  const [step, setStep] = useState(1);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Onboarding State
  const [selectedChapter, setSelectedChapter] = useState('');
  const [careerStage, setCareerStage] = useState<CareerStage>('student');
  const [bio, setBio] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [mentorInterest, setMentorInterest] = useState(false);

  useEffect(() => {
    const fetchChapters = async () => {
      const querySnapshot = await getDocs(collection(db, 'chapters'));
      const chaptersList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Chapter));
      setChapters(chaptersList);
    };
    fetchChapters();
  }, []);

  const handleComplete = async () => {
    if (!userData) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, 'users', userData.id), {
        chapterId: selectedChapter,
        careerStage,
        bio,
        interests,
        mentorAvailable: mentorInterest,
        role: 'member' as UserRole, // Move from visitor to member
        updatedAt: serverTimestamp()
      });
      await refreshUserData();
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);

  return (
    <div className="min-h-screen bg-brand-paper flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="flex gap-2 mb-12">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`h-2 flex-1 rounded-full transition-all duration-500 
                ${step >= s ? 'bg-brand-primary' : 'bg-gray-200'}`} 
            />
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] card-shadow border border-gray-100"
        >
          {step === 1 && (
            <div>
              <h1 className="text-3xl font-bold mb-2">Find Your Chapter</h1>
              <p className="text-gray-500 mb-8">Select the community you belong to. If you're here to explore, choose the Demo Chapter.</p>
              
              <div className="grid grid-cols-1 gap-4 mb-10">
                {chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => setSelectedChapter(chapter.id)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all flex items-center justify-between
                      ${selectedChapter === chapter.id 
                        ? 'border-brand-primary bg-brand-primary/5' 
                        : 'border-gray-100 hover:border-brand-primary/20 hover:bg-gray-50'}`}
                  >
                    <div>
                      <h3 className="font-bold text-lg">{chapter.name}</h3>
                      <p className="text-sm text-gray-500">{chapter.institutionName} • {chapter.city}</p>
                    </div>
                    {selectedChapter === chapter.id && <div className="bg-brand-primary text-white p-1 rounded-full"><Check size={16} /></div>}
                  </button>
                ))}
                {chapters.length === 0 && (
                  <div className="p-6 rounded-2xl border-2 border-dashed border-gray-200 text-center text-gray-400">
                    Loading chapters...
                  </div>
                )}
              </div>
              
              <button 
                onClick={nextStep}
                disabled={!selectedChapter}
                className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                Next <ChevronRight size={20} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-3xl font-bold mb-2">About You</h1>
              <p className="text-gray-500 mb-8">Help your chapter members know you better and discovery networking opportunities.</p>
              
              <div className="space-y-6 mb-10">
                <div>
                  <label className="block text-sm font-semibold mb-3">Career Stage</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['student', 'early_career', 'professional', 'senior'].map((stage) => (
                      <button
                        key={stage}
                        onClick={() => setCareerStage(stage as CareerStage)}
                        className={`py-3 rounded-xl border-2 capitalize transition-all
                          ${careerStage === stage 
                            ? 'border-brand-primary bg-brand-primary/5 font-bold' 
                            : 'border-gray-100 font-medium text-gray-500'}`}
                      >
                        {stage.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Short Bio</label>
                  <textarea 
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 bg-gray-50/50 min-h-[120px]"
                    placeholder="Tell us about yourself, your goals, and what you're passionate about..."
                  />
                </div>
              </div>

              <button 
                onClick={nextStep}
                className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
              >
                Next <ChevronRight size={20} />
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h1 className="text-3xl font-bold mb-2">Growth & Mentorship</h1>
              <p className="text-gray-500 mb-8">The core pillars of our community are mutual support and mentorship.</p>
              
              <div className="space-y-8 mb-10">
                <div className="p-6 rounded-2xl bg-brand-accent/20 border border-brand-accent/50">
                  <div className="flex items-start gap-4">
                    <input 
                      type="checkbox" 
                      id="mentor"
                      checked={mentorInterest}
                      onChange={(e) => setMentorInterest(e.target.checked)}
                      className="mt-1 w-5 h-5 accent-brand-primary"
                    />
                    <label htmlFor="mentor" className="cursor-pointer">
                      <span className="block font-bold">I'm interested in being a mentor</span>
                      <span className="text-sm text-gray-600">You'll be visible on the Mentorship Board for others to request guidance in your areas of expertise.</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">Interests & Help Areas</label>
                  <div className="flex flex-wrap gap-2">
                    {['Career Strategy', 'Public Speaking', 'Networking', 'Leadership', 'Tech', 'Health', 'Design', 'Research'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => {
                          if (interests.includes(tag)) setInterests(interests.filter(i => i !== tag));
                          else setInterests([...interests, tag]);
                        }}
                        className={`px-4 py-2 rounded-full border transition-all text-sm
                          ${interests.includes(tag) 
                            ? 'bg-brand-primary text-white border-brand-primary' 
                            : 'bg-white text-gray-500 border-gray-200 hover:border-brand-primary/50'}`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={handleComplete}
                disabled={loading}
                className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold text-lg disabled:opacity-50"
              >
                {loading ? 'Setting up your dashboard...' : 'Complete Onboarding'}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
