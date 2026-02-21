/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  Moon, 
  Sun, 
  ChevronRight, 
  ExternalLink,
  Code2,
  Database,
  Layout,
  Cpu,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap
} from 'lucide-react';
import Chatbot from './components/Chatbot';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const skills = [
    { name: 'Python', level: 90, icon: <Code2 size={18} /> },
    { name: 'Odoo', level: 85, icon: <Database size={18} /> },
    { name: 'PostgreSQL', level: 80, icon: <Database size={18} /> },
    { name: 'XML', level: 75, icon: <Code2 size={18} /> },
    { name: 'HTML/CSS', level: 85, icon: <Layout size={18} /> },
    { name: 'JavaScript', level: 70, icon: <Code2 size={18} /> },
    { name: 'UI/UX (Figma)', level: 80, icon: <Layout size={18} /> },
    { name: 'OpenCV', level: 75, icon: <Cpu size={18} /> },
  ];

  const experience = [
    {
      title: "Junior Odoo Developer",
      company: "Myanmar Information Technology (MIT)",
      location: "Yangon",
      period: "Present",
      description: "Specializing in Odoo customization, ERP implementation, and PostgreSQL database management."
    },
    {
      title: "AI Project Leader",
      company: "ICTRC Yangon",
      location: "Yangon",
      period: "Previous",
      description: "Led projects on helmet detection and license plate recognition using Python and OpenCV."
    },
    {
      title: "Seminar Presenter",
      company: "ICTRC",
      location: "Yangon",
      period: "Previous",
      description: "Presented technical seminars on AI and computer vision developments."
    }
  ];

  const education = [
    {
      degree: "M.C.Sc (Candidate)",
      school: "University of Computer Studies (Mandalay)",
      period: "Ongoing"
    },
    {
      degree: "B.C.Sc",
      school: "University of Computer Studies (Mandalay)",
      period: "Graduated"
    }
  ];

  const certificates = [
    { name: "UXMM Build Better: UI/UX for Future Developers", issuer: "UXMM" },
    { name: "Advanced Excel", issuer: "Professional Training" },
    { name: "UI/UX Zero to Hero", issuer: "Design Academy" }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-emerald-500/30">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 glass border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display font-bold text-xl tracking-tight"
          >
            HCA<span className="text-emerald-500">.</span>
          </motion.div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium opacity-70">
              <a href="#about" className="hover:text-emerald-500 transition-colors">About</a>
              <a href="#experience" className="hover:text-emerald-500 transition-colors">Experience</a>
              <a href="#skills" className="hover:text-emerald-500 transition-colors">Skills</a>
              <a href="#contact" className="hover:text-emerald-500 transition-colors">Contact</a>
            </div>
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center px-6 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold mb-6 tracking-wider uppercase">
                Available for new projects
              </span>
              <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
                Htoo Charr <br />
                <span className="text-emerald-500">Aung</span>
              </h1>
              <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-8 max-w-lg leading-relaxed">
                Junior Odoo Developer & AI Enthusiast specializing in ERP implementation and Computer Vision.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-emerald-600 text-white rounded-full font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all flex items-center gap-2"
                >
                  <Download size={18} />
                  Download CV
                </motion.button>
                <div className="flex items-center gap-4 px-4">
                  <a href="https://linkedin.com/in/htoo-charr-aung-767b0b374" target="_blank" className="p-2 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500 transition-colors">
                    <Linkedin size={20} />
                  </a>
                  <a href="mailto:xtoocharraung@gmail.com" className="p-2 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500 transition-colors">
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 relative group">
                <img 
                  src="https://picsum.photos/seed/profile/800/800" 
                  alt="Htoo Charr Aung" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-emerald-500/10 group-hover:bg-transparent transition-colors" />
              </div>
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 p-4 glass rounded-2xl shadow-xl hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500 rounded-lg text-white">
                    <Database size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold opacity-50">Expertise</p>
                    <p className="font-bold text-sm">Odoo ERP</p>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-6 -left-6 p-4 glass rounded-2xl shadow-xl hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500 rounded-lg text-white">
                    <Cpu size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold opacity-50">Focus</p>
                    <p className="font-bold text-sm">AI & CV</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="md:col-span-1">
                <h2 className="font-display text-3xl font-bold mb-4">Professional Summary</h2>
                <div className="w-12 h-1 bg-emerald-500 rounded-full" />
              </div>
              <div className="md:col-span-2">
                <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
                  B.C.Sc graduate from University of Computer Studies (Mandalay) and current M.C.Sc Candidate. 
                  As a Junior Odoo Developer at Myanmar Information Technology (MIT), I specialize in Python-based ERP customization and implementation.
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  My journey in tech is fueled by a passion for AI. I've led projects at ICTRC Yangon focusing on computer vision applications like helmet detection and license plate recognition. I believe in the power of technology to solve real-world problems through efficient ERP systems and innovative AI solutions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 px-6 bg-zinc-100 dark:bg-zinc-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold mb-4">Experience & Education</h2>
              <p className="text-zinc-600 dark:text-zinc-400">My professional journey and academic background</p>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              {/* Experience Timeline */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <Briefcase className="text-emerald-500" />
                  <h3 className="text-2xl font-bold">Work Experience</h3>
                </div>
                <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800">
                  {experience.map((exp, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="pl-12 relative"
                    >
                      <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border-2 border-emerald-500 flex items-center justify-center z-10">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      </div>
                      <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">{exp.period}</span>
                      <h4 className="text-xl font-bold mt-1">{exp.title}</h4>
                      <p className="text-sm font-medium opacity-70 mb-2">{exp.company} • {exp.location}</p>
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Education Timeline */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <GraduationCap className="text-emerald-500" />
                  <h3 className="text-2xl font-bold">Education</h3>
                </div>
                <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800">
                  {education.map((edu, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="pl-12 relative"
                    >
                      <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border-2 border-emerald-500 flex items-center justify-center z-10">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      </div>
                      <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">{edu.period}</span>
                      <h4 className="text-xl font-bold mt-1">{edu.degree}</h4>
                      <p className="text-sm font-medium opacity-70">{edu.school}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <h2 className="font-display text-4xl font-bold mb-4">Technical Skills</h2>
                <p className="text-zinc-600 dark:text-zinc-400">Tools and technologies I use to build solutions</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-widest">Development</span>
                <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-widest">Design</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 transition-all group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-bold opacity-50">{skill.level}%</span>
                  </div>
                  <h4 className="font-bold mb-3">{skill.name}</h4>
                  <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-emerald-500"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section className="py-24 px-6 bg-zinc-900 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <Award className="text-emerald-500" size={32} />
              <h2 className="font-display text-3xl font-bold">Certifications</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {certificates.map((cert, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-2xl bg-zinc-800/50 border border-zinc-700 hover:border-emerald-500 transition-all"
                >
                  <p className="text-emerald-500 text-xs font-bold uppercase tracking-widest mb-2">{cert.issuer}</p>
                  <h4 className="text-lg font-bold leading-tight">{cert.name}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="glass-darker rounded-[2rem] p-8 md:p-16 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="grid md:grid-cols-2 gap-16 relative z-10">
                <div>
                  <h2 className="font-display text-4xl font-bold mb-6">Let's connect</h2>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-12 text-lg">
                    I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase opacity-50">Email</p>
                        <p className="font-bold">xtoocharraung@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase opacity-50">Phone</p>
                        <p className="font-bold">09775533929</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase opacity-50">Location</p>
                        <p className="font-bold">Hlaing Township, Yangon</p>
                      </div>
                    </div>
                  </div>
                </div>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase opacity-50 ml-1">Name</label>
                      <input type="text" className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase opacity-50 ml-1">Email</label>
                      <input type="email" className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase opacity-50 ml-1">Message</label>
                    <textarea rows={4} className="w-full bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none resize-none" placeholder="How can I help you?" />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all"
                  >
                    Send Message
                  </motion.button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="font-display font-bold text-xl">
            HCA<span className="text-emerald-500">.</span>
          </div>
          <p className="text-sm opacity-50">
            © {new Date().getFullYear()} Htoo Charr Aung. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="https://linkedin.com/in/htoo-charr-aung-767b0b374" target="_blank" className="opacity-50 hover:opacity-100 hover:text-emerald-500 transition-all">
              <Linkedin size={20} />
            </a>
            <a href="mailto:xtoocharraung@gmail.com" className="opacity-50 hover:opacity-100 hover:text-emerald-500 transition-all">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}
