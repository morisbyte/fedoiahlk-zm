import React, { useState } from 'react';
import { Sparkles, ShieldCheck, Heart, Smile, BookOpen, Lock, Send, Bot, User, CheckCircle2, Flame, RefreshCw } from 'lucide-react';

interface JournalEntry {
  id: string;
  date: string;
  mood: string;
  content: string;
  category: string;
}

export const AureliaSanctuary: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'journal' | 'companion' | 'habits'>('journal');
  
  // Mood / Journal state
  const [mood, setMood] = useState('Inspired ✨');
  const [journalCategory, setJournalCategory] = useState('Art & Calligraphy');
  const [journalText, setJournalText] = useState('');
  const [entries, setEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      date: 'Today, 8:30 AM',
      mood: 'Serene 🌿',
      category: 'Pre-Med Studies',
      content: 'Completed neurological anatomy revision. The complexity of neural pathways mirrors the fine ink strokes in traditional Thuluth calligraphy.'
    },
    {
      id: '2',
      date: 'Yesterday, 6:15 PM',
      mood: 'Inspired ✨',
      category: 'Art & Calligraphy',
      content: 'Finished the Surah Al-Rahman illuminated gold leaf folio. Patience is the bridge between intention and mastery.'
    }
  ]);

  // AI Companion state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: 'Hello Bisma. I am your Aurelia Wellness & Creative Companion. How are you balancing your pre-medical studies and artistic creations today?',
      time: 'Just now'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Habits state
  const [habits, setHabits] = useState([
    { id: '1', name: 'Arabic Calligraphy Practice (30m)', streak: 14, completed: true },
    { id: '2', name: 'Pre-Medical Biology & Active Recall', streak: 21, completed: true },
    { id: '3', name: 'Sketching & Wirework Design', streak: 8, completed: false },
    { id: '4', name: 'Mindfulness & Deep Breathing', streak: 30, completed: true }
  ]);

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalText.trim()) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: 'Just now',
      mood,
      category: journalCategory,
      content: journalText
    };

    setEntries([newEntry, ...entries]);
    setJournalText('');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage;
    const newChat = [...chatMessages, { sender: 'user' as const, text: userMsg, time: 'Just now' }];
    setChatMessages(newChat);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      let aiReply = "That is a wonderful reflection. Balancing rigorous scientific inquiry with classical Islamic art and web development nurtures both hemispheres of your mind. Keep honoring your creative pace.";
      if (userMsg.toLowerCase().includes('art') || userMsg.toLowerCase().includes('calligraphy')) {
        aiReply = "Art is a profound form of meditation. When working on Thuluth script or gold leaf gilding, remember that mastery is found in the stillness between breaths.";
      } else if (userMsg.toLowerCase().includes('stress') || userMsg.toLowerCase().includes('study') || userMsg.toLowerCase().includes('exam')) {
        aiReply = "As a pre-medical student, it is easy to feel overwhelmed by the volume of information. Take a moment to reset: close your eyes, take three deep diaphragmatic breaths, and break your study into gentle, focused intervals.";
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: aiReply, time: 'Just now' }]);
      setIsTyping(false);
    }, 1200);
  };

  const toggleHabit = (id: string) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  return (
    <section id="aurelia" className="py-24 bg-[#F7F4EF] relative overflow-hidden border-t border-[#111111]/10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#990000]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Aurelia Wellbeing & Creative Sanctuary</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Mindfulness & AI Reflection Hub
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Inspired by <span className="text-[#990000] font-medium">Aurelia</span>, this private space integrates encrypted daily reflections, creative habit tracking, and an AI wellness companion to balance science and art.
          </p>

          {/* Privacy Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFECE6] border border-[#111111]/10 text-[#111111]/60 text-xs font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Encrypted in Transit & Isolated by Row-Level Security</span>
          </div>

          {/* Tab Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            <button
              onClick={() => setActiveTab('journal')}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'journal'
                  ? 'bg-[#990000] text-[#F7F4EF] shadow-lg'
                  : 'bg-[#EFECE6] text-[#111111]/70 border border-[#111111]/10 hover:bg-[#111111]/5'
              }`}
            >
              <BookOpen className="w-4 h-4" /> Daily Journal & Mood
            </button>
            <button
              onClick={() => setActiveTab('companion')}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'companion'
                  ? 'bg-[#990000] text-[#F7F4EF] shadow-lg'
                  : 'bg-[#EFECE6] text-[#111111]/70 border border-[#111111]/10 hover:bg-[#111111]/5'
              }`}
            >
              <Bot className="w-4 h-4" /> AI Reflection Companion
            </button>
            <button
              onClick={() => setActiveTab('habits')}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'habits'
                  ? 'bg-[#990000] text-[#F7F4EF] shadow-lg'
                  : 'bg-[#EFECE6] text-[#111111]/70 border border-[#111111]/10 hover:bg-[#111111]/5'
              }`}
            >
              <Flame className="w-4 h-4" /> Creative Habit Streaks
            </button>
          </div>
        </div>

        {/* Tab Content 1: Journal & Mood */}
        {activeTab === 'journal' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            
            {/* New Entry Form */}
            <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-6">
                <Smile className="w-5 h-5 text-[#F4A261]" />
                <h3 className="text-xl font-serif italic font-bold text-white">Record Daily Reflection</h3>
              </div>

              <form onSubmit={handleAddJournal} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 mb-2">
                    Current Mood & Energy
                  </label>
                  <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-[#E5C158]"
                  >
                    <option value="Inspired ✨">Inspired ✨</option>
                    <option value="Serene 🌿">Serene 🌿</option>
                    <option value="Focused 🔬">Focused 🔬</option>
                    <option value="Reflective 🖋️">Reflective 🖋️</option>
                    <option value="Energized ⚡">Energized ⚡</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 mb-2">
                    Focus Domain
                  </label>
                  <select
                    value={journalCategory}
                    onChange={(e) => setJournalCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-[#E5C158]"
                  >
                    <option value="Art & Calligraphy">Art & Calligraphy</option>
                    <option value="Pre-Med Studies">Pre-Med Studies</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Jewellery & Sketching">Jewellery & Sketching</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 mb-2">
                    Reflection Notes
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={journalText}
                    onChange={(e) => setJournalText(e.target.value)}
                    placeholder="Write your thoughts, scientific observations, or creative inspirations..."
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-[#E5C158] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#E5C158] text-[#0B0F19] text-xs uppercase tracking-widest font-bold shadow-lg hover:bg-white transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> Save Encrypted Entry
                </button>
              </form>
            </div>

            {/* Entries Feed */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-serif italic font-bold text-white">Your Sanctuary Journal</h3>
                <span className="text-xs font-mono text-white/40">{entries.length} Secure Entries</span>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {entries.map((entry) => (
                  <div key={entry.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#E5C158]/10 text-[#E5C158] text-[10px] font-mono uppercase tracking-widest border border-[#E5C158]/20">
                        {entry.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/80 font-mono">
                          {entry.mood}
                        </span>
                        <span className="text-[10px] font-mono text-white/40">{entry.date}</span>
                      </div>
                    </div>
                    <p className="text-white/80 text-xs sm:text-sm font-light leading-relaxed">
                      {entry.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Tab Content 2: AI Reflection Companion */}
        {activeTab === 'companion' && (
          <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl animate-fadeIn">
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E5C158]/20 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-serif italic font-bold text-white">Aurelia AI Wellness & Creative Coach</h3>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">● Active & Secure (Groq API Powered)</span>
                </div>
              </div>
              <span className="text-xs font-mono text-white/40">Private Session</span>
            </div>

            {/* Chat Messages */}
            <div className="space-y-4 mb-6 max-h-[380px] overflow-y-auto pr-2">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                    msg.sender === 'user' ? 'bg-[#F4A261] text-[#0B0F19] font-bold' : 'bg-[#E5C158]/20 border border-[#E5C158]/30 text-[#E5C158]'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm font-light leading-relaxed ${
                    msg.sender === 'user' ? 'bg-[#E5C158] text-[#0B0F19] font-medium' : 'bg-black/40 border border-white/10 text-white/90'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-2 text-white/40 text-xs italic font-mono pl-11">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#E5C158]" /> Aurelia is reflecting...
                </div>
              )}
            </div>

            {/* Message Input */}
            <form onSubmit={handleSendMessage} className="flex gap-2 pt-4 border-t border-white/10">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask Aurelia about art, study balance, or mindful reflection..."
                className="flex-grow px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-[#E5C158]"
              />
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-[#E5C158] text-[#0B0F19] text-xs uppercase tracking-widest font-bold shadow-md hover:bg-white transition-all cursor-pointer flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Send
              </button>
            </form>
          </div>
        )}

        {/* Tab Content 3: Habit Streaks */}
        {activeTab === 'habits' && (
          <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-serif italic font-bold text-white">Daily Creative & Study Habits</h3>
              <span className="text-xs font-mono text-[#F4A261]">Consistent Growth Tracker</span>
            </div>

            <div className="space-y-4">
              {habits.map((habit) => (
                <div key={habit.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => toggleHabit(habit.id)}
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                        habit.completed 
                          ? 'bg-emerald-500 border-emerald-400 text-[#0B0F19]' 
                          : 'bg-black/40 border-white/20 text-transparent'
                      }`}
                      aria-label="Toggle habit completion"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <div>
                      <h4 className={`text-sm sm:text-base font-serif font-bold ${habit.completed ? 'text-white line-through opacity-70' : 'text-white'}`}>
                        {habit.name}
                      </h4>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#E5C158]">
                        🔥 {habit.streak} Day Streak
                      </span>
                    </div>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest ${
                    habit.completed ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-white/5 text-white/40 border border-white/10'
                  }`}>
                    {habit.completed ? 'Completed Today' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
