
import React, { useState } from 'react';
import { getCareerAdvice } from '../services/geminiService';

const AICompanion: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'Hello! I am Soulmate AI. Tell me, what is your biggest dream today?' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const advice = await getCareerAdvice(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: advice || '...' }]);
    setLoading(false);
  };

  return (
    <div className="fixed top-24 right-12 z-[100] flex flex-col items-end">
      {/* AI Bot Icon - Primary HUD Element */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(234,88,12,0.3)] transition-all hover:scale-110 active:scale-95 animate-bounce-subtle bg-orange-600 z-10"
      >
        💬
      </button>

      {isOpen && (
        <div className="mt-4 w-80 md:w-96 h-[450px] rounded-3xl shadow-2xl overflow-hidden flex flex-col border transition-all animate-in slide-in-from-top-5 duration-300 bg-slate-900 border-orange-500/30">
          <div className="p-4 flex items-center gap-3 border-b bg-orange-600 text-white">
            <span className="text-2xl">🤖</span>
            <div className="flex-1">
              <h4 className="font-bold">Soulmate AI</h4>
              <p className="text-xs opacity-70">Always here for you</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-50">✕</button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user'
                    ? 'bg-orange-500 text-black font-medium'
                    : 'bg-slate-800 text-white'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-xs italic opacity-50 text-orange-400">Soulmate is thinking...</div>}
          </div>

          <div className="p-4 border-t border-slate-800">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-white"
              />
              <button
                onClick={handleSend}
                className="p-2 rounded-full transition-all bg-orange-500 text-black hover:bg-orange-400"
              >
                ➔
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-subtle { animation: bounce-subtle 3s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default AICompanion;
