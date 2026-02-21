import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

const PORTFOLIO_DATA = {
  skills: "Htoo Charr Aung is skilled in Python, Odoo, PostgreSQL, XML, HTML, CSS, JavaScript, Figma, and Adobe XD. He also has experience with AI projects like helmet detection and license plate recognition.",
  experience: "He is currently a Junior Odoo Developer at MIT. Previously, he was an AI Project Leader at ICTRC Yangon, working on OpenCV projects.",
  education: "He holds a B.C.Sc from the University of Computer Studies (Mandalay) and is currently an M.C.Sc Candidate at the same university.",
  projects: "Key projects include Helmet Detection and License Plate Recognition using Python & OpenCV, and various Odoo ERP customizations.",
  contact: "You can reach him at xtoocharraung@gmail.com or call 09775533929. He's also on LinkedIn: linkedin.com/in/htoo-charr-aung-767b0b374",
  general: "Htoo Charr Aung is a Junior Odoo Developer and AI Enthusiast based in Hlaing Township, Yangon. He's passionate about ERP systems and computer vision."
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi 👋 I'm Htoo Charr Aung's AI Assistant. Ask me about skills, experience, or projects!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simple rule-based logic
    setTimeout(() => {
      const botResponse = getBotResponse(input.toLowerCase());
      const botMsg: Message = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  const getBotResponse = (query: string): string => {
    if (query.includes('skill') || query.includes('tech') || query.includes('know')) {
      return PORTFOLIO_DATA.skills;
    }
    if (query.includes('experience') || query.includes('work') || query.includes('job')) {
      return PORTFOLIO_DATA.experience;
    }
    if (query.includes('education') || query.includes('study') || query.includes('university') || query.includes('degree')) {
      return PORTFOLIO_DATA.education;
    }
    if (query.includes('project') || query.includes('build') || query.includes('make')) {
      return PORTFOLIO_DATA.projects;
    }
    if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('reach')) {
      return PORTFOLIO_DATA.contact;
    }
    if (query.includes('hi') || query.includes('hello') || query.includes('hey')) {
      return "Hello! How can I help you learn more about Htoo Charr Aung today?";
    }
    return "I'm not sure about that. You can ask me about his skills, experience, education, projects, or contact info!";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-[320px] sm:w-[380px] h-[500px] glass-darker rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-zinc-900 dark:bg-zinc-800 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">HCA Assistant</h3>
                  <p className="text-[10px] opacity-70">Always online</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      msg.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-tr-none'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me something..."
                  className="flex-1 bg-zinc-100 dark:bg-zinc-800 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <button
                  onClick={handleSend}
                  className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center hover:bg-emerald-700 transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-emerald-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-700 transition-colors"
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </motion.button>
    </div>
  );
}
