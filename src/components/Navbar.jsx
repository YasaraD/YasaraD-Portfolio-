import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Github, Linkedin, Mail, MessageCircle, Command } from 'lucide-react';
import { contactConfig } from '../data/contactConfig';

export default function Navbar({ onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const navLinks = [
    { id: 'about', name: 'About', href: '#about' },
    { id: 'projects', name: 'Projects', href: '#projects' },
    { id: 'experience', name: 'Experience', href: '#experience' },
    { id: 'skills', name: 'Skills', href: '#skills' },
    { id: 'education', name: 'Education', href: '#education' },
    { id: 'contact', name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-800/80 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-4'
      }`}
    >
      {/* Precision Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-500/40 via-sky-400 to-white origin-left z-50 pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand / Monogram */}
        <a href="#" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-[#121215] border border-zinc-800 flex items-center justify-center font-mono text-sm font-bold text-white group-hover:border-sky-400/50 transition-all">
            <span className="text-sky-400">Y</span>D
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-bold text-base text-white tracking-tight">
              {contactConfig.shortName} <span className="text-zinc-400 font-medium">Dissanayake</span>
            </span>
            <span className="text-[11px] font-mono text-zinc-500 mt-0.5">AI / ML &amp; Analytics</span>
          </div>
        </a>

        {/* Desktop Scroll-Spy Nav Pill */}
        <nav className="hidden md:flex items-center gap-1 bg-[#121215]/90 border border-zinc-800/90 rounded-full p-1.5 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id && scrolled;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative text-sm px-4 py-1.5 rounded-full transition-colors font-medium ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-zinc-800 border border-zinc-700/80"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Command Palette + Socials + CTA */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCommand}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#121215] border border-zinc-800 text-xs font-mono text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            title="Open Command Palette (Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5 text-sky-400" />
            <span>K</span>
          </button>

          <div className="flex items-center gap-1 pr-2 border-r border-zinc-800">
            <a
              href={contactConfig.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
              title={`GitHub (${contactConfig.socials.github.handle})`}
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={contactConfig.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-xl text-zinc-400 hover:text-sky-400 hover:bg-sky-500/10 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <a
            href="#contact"
            className="flex items-center gap-1.5 text-sm font-semibold px-5 py-2 rounded-full bg-white text-zinc-950 hover:bg-sky-400 transition-all duration-200"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
            aria-label="Quick Search"
          >
            <Command className="w-4 h-4 text-sky-400" />
          </button>
          <a
            href="#contact"
            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white text-zinc-950"
          >
            Contact
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mx-4 mt-3 rounded-2xl bg-[#121215] border border-zinc-800 p-5 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 px-3 py-2 rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-3 mt-1 border-t border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <a
                    href={contactConfig.socials.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={contactConfig.socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-sky-400"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={contactConfig.socials.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <a
                    href={contactConfig.email.mailto}
                    className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>

                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs px-3.5 py-2 rounded-full bg-white text-zinc-950 font-semibold"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
