import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Gamepad2, 
  Coffee, 
  Briefcase, 
  Sparkles, 
  ChevronRight,
  ArrowRight,
  Users,
  CheckCircle2,
  Play
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, color }: { icon: any, title: string, description: string, color: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-3xl card-shadow border border-gray-100 flex flex-col gap-4"
  >
    <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-white mb-2`}>
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </motion.div>
);

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between mx-auto max-w-7xl mt-4 rounded-2xl shadow-sm border border-brand-primary/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold italic">H</div>
          <span className="text-xl font-bold tracking-tight">Her Move</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#vision" className="hover:text-brand-primary transition-colors">Vision</a>
          <a href="#spaces" className="hover:text-brand-primary transition-colors">The Spaces</a>
          <a href="#chapters" className="hover:text-brand-primary transition-colors">Chapters</a>
        </div>
        <Link 
          to="/auth" 
          className="bg-brand-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-brand-primary/20 hover:scale-105 transition-transform"
        >
          Join Her Move
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-bold mb-6 tracking-wide uppercase">
              Women Lead Presents
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-8 font-serif">
              Moving together, <br />
              <span className="text-brand-primary italic">connecting</span> through play.
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Her Move is a chapter-based platform for women to build community through structured interaction, mentorship, and professional growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link 
                to="/auth" 
                className="w-full sm:w-auto bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-brand-primary/30 flex items-center justify-center gap-2"
              >
                Start Your Journey <ChevronRight size={20} />
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-lg border-2 border-gray-200 flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                Learn About Chapters
              </button>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="aspect-square bg-brand-accent rounded-[3rem] overflow-hidden relative shadow-2xl rotate-3">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                alt="Women connecting" 
                className="w-full h-full object-cover -rotate-3 scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-10 left-10 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-bold uppercase tracking-widest text-white/80">Live Now</span>
                </div>
                <h3 className="text-2xl font-bold">Women Lead Chapter #01</h3>
              </div>
            </div>
            
            {/* Experience Card Overlays */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-10 -right-10 glass p-5 rounded-2xl shadow-xl w-48 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white">
                  <Gamepad2 size={16} />
                </div>
                <span className="text-sm font-bold">Game Zone</span>
              </div>
              <p className="text-xs text-gray-500">New Her Reality cards available</p>
            </motion.div>

            <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute -bottom-5 -left-16 glass p-5 rounded-2xl shadow-xl w-56 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-brand-secondary flex items-center justify-center text-white">
                  <Briefcase size={16} />
                </div>
                <span className="text-sm font-bold">Career Center</span>
              </div>
              <p className="text-xs text-gray-500">3 new internship postings today</p>
            </motion.div>
          </motion.div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-primary/5 rounded-full blur-[80px] -z-10" />
        </div>
      </section>

      {/* Vision Statement */}
      <section id="vision" className="bg-brand-dark py-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
              "We believe informal community spaces can close networking and opportunity gaps when they are <span className="text-brand-primary italic">intentionally designed</span> for women."
            </h2>
            <div className="h-1 w-20 bg-brand-primary mx-auto mb-10" />
            <p className="text-xl text-brand-paper/70 font-light">
              Her Move provides the structure for belonging to happen naturally through four key spaces.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Four Spaces */}
      <section id="spaces" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Ecosystem</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">The architecture of your community experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            icon={Gamepad2}
            title="Game Zone"
            color="bg-purple-500"
            description="Our signature Her Reality game creates safe, shared experiences and opens meaningful dialogue through play."
          />
          <FeatureCard 
            icon={Coffee}
            title="Coffee Corner"
            color="bg-brand-secondary"
            description="Informal, low-pressure spaces for daily conversation, finding your people, and building deep relationships."
          />
          <FeatureCard 
            icon={Briefcase}
            title="Career Center"
            color="bg-blue-500"
            description="A dedicated board for opportunities, internship postings, and professional development resources."
          />
          <FeatureCard 
            icon={Sparkles}
            title="Mentorship"
            color="bg-brand-primary"
            description="Structured support connecting women at different career stages for guidance, wisdom, and advocacy."
          />
        </div>
      </section>

      {/* Her Reality Section */}
      <section className="bg-brand-accent/30 py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-6 font-serif">Her Reality</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Connection through play. Our signature card game uses real-world scenarios and facts to spark discovery, empathy, and collective problem-solving.
            </p>
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-brand-primary mt-1 shrink-0" size={20} />
                <p><span className="font-bold">Scenario Cards:</span> Navigate workplace dilemmas and lifestyle situations together.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-brand-primary mt-1 shrink-0" size={20} />
                <p><span className="font-bold">Fact Cards:</span> Discover the data on gender equity and career progression.</p>
              </div>
            </div>
            <Link 
              to="/auth" 
              className="inline-flex items-center gap-2 text-brand-primary font-bold text-lg hover:gap-4 transition-all"
            >
              Explore Game Zone <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="flex-1 flex gap-4 relative">
            <motion.div 
               style={{ y: -20 }}
               className="bg-white p-8 rounded-3xl w-72 h-[420px] shadow-2xl relative z-10 border border-gray-200"
            >
              <div className="w-full aspect-[2/3] bg-brand-primary rounded-2xl mb-6 flex items-center justify-center text-white">
                <Sparkles size={64} />
              </div>
              <h3 className="font-bold text-xl mb-4 italic font-serif">The First Chair</h3>
              <p className="text-sm text-gray-600">You are the first woman to lead a committee in your field. Do you choose to model yourself after predecessors or chart a new path?</p>
            </motion.div>
            
            <motion.div 
               style={{ y: 20 }}
               className="bg-white p-8 rounded-3xl w-72 h-[420px] shadow-2xl border border-gray-200 rotate-6"
            >
               <div className="w-full aspect-[2/3] bg-brand-secondary/20 rounded-2xl mb-6 flex items-center justify-center text-brand-secondary">
                <Users size={64} />
              </div>
              <h3 className="font-bold text-xl mb-4 italic font-serif">The Networking Gap</h3>
              <p className="text-sm text-gray-600">Did you know? Informal networking accounts for up to 70% of professional hires. How can your chapter help?</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chapters CTA */}
      <section id="chapters" className="py-24 px-6 text-center max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-6 italic font-serif">Bring Her Move to Your Chapter</h2>
        <p className="text-xl text-gray-600 mb-12">
          Designed for schools, universities, hospitals, corporate offices, and community centers. Launch. Pilot. Lead.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16 px-4">
          <div className="p-6">
            <span className="block text-5xl font-bold text-brand-primary mb-2">01</span>
            <p className="font-medium">Adopt the Model</p>
          </div>
          <div className="p-6">
            <span className="block text-5xl font-bold text-brand-primary mb-2">02</span>
            <p className="font-medium">Activate the Spaces</p>
          </div>
          <div className="p-6">
            <span className="block text-5xl font-bold text-brand-primary mb-2">03</span>
            <p className="font-medium">Grow Your Impact</p>
          </div>
        </div>
        <button className="bg-brand-dark text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-black transition-colors">
          Start a Chapter
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold italic">H</div>
            <span className="text-xl font-bold tracking-tight">Her Move</span>
          </div>
          <p className="text-gray-400 text-sm">© 2026 Her Move Platform. A Women Lead Project.</p>
          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-brand-primary">Twitter</a>
            <a href="#" className="hover:text-brand-primary">LinkedIn</a>
            <a href="#" className="hover:text-brand-primary">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
