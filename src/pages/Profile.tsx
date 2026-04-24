import React, { useState, useEffect } from 'react';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { 
  User as UserIcon, 
  MapPin, 
  Sparkles, 
  Briefcase, 
  Check,
  Save,
  Camera,
  Heart,
  Target
} from 'lucide-react';
import { CareerStage } from '../types';

export default function Profile() {
  const { userData, refreshUserData } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Edit State
  const [name, setName] = useState(userData?.name || '');
  const [bio, setBio] = useState(userData?.bio || '');
  const [careerStage, setCareerStage] = useState<CareerStage>(userData?.careerStage || 'student');
  const [interests, setInterests] = useState<string[]>(userData?.interests || []);
  const [mentorAvailable, setMentorAvailable] = useState(userData?.mentorAvailable || false);

  useEffect(() => {
    if (userData) {
      setName(userData.name);
      setBio(userData.bio || '');
      setCareerStage(userData.careerStage || 'student');
      setInterests(userData.interests || []);
      setMentorAvailable(userData.mentorAvailable || false);
    }
  }, [userData]);

  const handleSave = async () => {
    if (!userData) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, 'users', userData.id), {
        name,
        bio,
        careerStage,
        interests,
        mentorAvailable,
        updatedAt: serverTimestamp()
      });
      await refreshUserData();
      setEditing(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) setInterests(interests.filter(i => i !== interest));
    else setInterests([...interests, interest]);
  };

  if (!userData) return <div className="p-8 text-center text-gray-400">Loading profile...</div>;

  const InterestTag = ({ text, editable = false }: { text: string, editable?: boolean, key?: string }) => (
    <button 
      disabled={!editable}
      type="button"
      onClick={() => toggleInterest(text)}
      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border
        ${interests.includes(text) 
          ? 'bg-brand-primary text-white border-brand-primary' 
          : 'bg-white text-gray-400 border-gray-100 hover:border-brand-primary/30'}`}
    >
      {text}
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="relative">
        <div className="h-48 w-full bg-gradient-to-r from-brand-primary/40 to-brand-secondary/40 rounded-[3rem]" />
        <div className="absolute -bottom-16 left-8 md:left-12 flex flex-col md:flex-row items-end gap-6 w-full">
          <div className="relative group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-8 border-brand-paper bg-white shadow-2xl overflow-hidden">
               <img src={userData.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.id}`} alt={userData.name} className="w-full h-full object-cover" />
            </div>
            {editing && (
              <button className="absolute bottom-2 right-2 p-2 bg-brand-dark text-white rounded-full shadow-lg">
                <Camera size={18} />
              </button>
            )}
          </div>
          <div className="flex-1 pb-4">
            {editing ? (
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="text-3xl md:text-4xl font-bold bg-white/50 border-b-2 border-brand-primary focus:outline-none mb-2 px-2"
              />
            ) : (
              <h1 className="text-3xl md:text-4xl font-bold font-serif italic mb-2">{userData.name}</h1>
            )}
            <div className="flex items-center gap-4 text-gray-500 font-medium">
              <span className="bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {careerStage.replace('_', ' ')}
              </span>
              <span className="flex items-center gap-1 text-sm"><MapPin size={16} /> Member of Demo Chapter</span>
            </div>
          </div>
          <div className="md:pb-4 md:pr-16">
            <button 
              onClick={() => editing ? handleSave() : setEditing(true)}
              className={`px-8 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-xl
                ${editing ? 'bg-brand-dark text-white shadow-black/20' : 'bg-brand-primary text-white shadow-brand-primary/20'}`}
            >
              {editing ? <Save size={20} /> : null}
              {editing ? (loading ? 'Saving...' : 'Save Profile') : 'Edit Profile'}
            </button>
          </div>
        </div>
      </div>

      <div className="pt-20 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           {/* Bio Section */}
           <div className="bg-white p-8 md:p-10 rounded-[2.5rem] card-shadow border border-gray-50">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Sparkles size={20} className="text-brand-primary" />
                About Me
              </h3>
              {editing ? (
                <textarea 
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full min-h-[160px] p-6 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-primary/10 text-gray-700 leading-relaxed"
                  placeholder="Share your story, your professional goals, and what you love about this community..."
                />
              ) : (
                <p className="text-gray-600 leading-relaxed italic text-lg">
                  "{userData.bio || 'Your bio will appear here. Tell the community about your journey and what you\'re leading next.'}"
                </p>
              )}
           </div>

           {/* Interests Section */}
           <div className="bg-white p-8 md:p-10 rounded-[2.5rem] card-shadow border border-gray-50">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Target size={20} className="text-brand-primary" />
                Interests & Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Career Strategy', 'Public Speaking', 'Networking', 'Leadership', 'Tech', 'Health', 'Design', 'Research', 'Marketing', 'Finance'].map(tag => (
                  <InterestTag key={tag} text={tag} editable={editing} />
                ))}
              </div>
           </div>
        </div>

        <div className="space-y-8">
           {/* Mentorship Settings */}
           <div className={`p-8 rounded-[2.5rem] border transition-all
              ${mentorAvailable ? 'bg-brand-primary text-white border-brand-primary shadow-xl shadow-brand-primary/20' : 'bg-white text-gray-500 border-gray-100 italic'}`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold flex items-center gap-2">
                  <Heart size={20} /> Mentorship
                </h3>
                {editing && (
                  <input 
                    type="checkbox" 
                    checked={mentorAvailable}
                    onChange={(e) => setMentorAvailable(e.target.checked)}
                    className="w-6 h-6 accent-brand-accent cursor-pointer"
                  />
                )}
              </div>
              <p className="text-sm leading-relaxed mb-6">
                {mentorAvailable 
                  ? "You are currently listed as an available mentor in your directory. Members can request your support."
                  : "You are not currently listed as a mentor. Enable this in 'Edit Profile' to offer support to other women."}
              </p>
              {!editing && mentorAvailable && (
                <div className="bg-white/20 p-4 rounded-2xl flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                   <span className="text-xs font-bold uppercase tracking-widest">Available Now</span>
                </div>
              )}
           </div>

           <div className="bg-brand-secondary/10 p-8 rounded-[2.5rem] border border-brand-secondary/20">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-brand-secondary">
                <Briefcase size={20} /> Chapter Activity
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Events Attended</span>
                  <span className="font-bold">12</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Mentorships</span>
                  <span className="font-bold">2</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Resources Shared</span>
                  <span className="font-bold">4</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
