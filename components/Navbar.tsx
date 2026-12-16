'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RESUME_URL = 'https://raw.githubusercontent.com/prasadnar100699/PN-Portfolio/main/public/resume/PrasadNarkhede_Cloud_Devops_Engineer.pdf';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav initial={{ y: -70 }} animate={{ y: 0 }} className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${isScrolled ? 'border-[#e6e0d3] bg-[#f5f2e9]/95 shadow-sm backdrop-blur-lg' : 'border-white/10 bg-[#102426]/95 backdrop-blur-md'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          <a href="#home" onClick={(event) => { event.preventDefault(); scrollToSection('#home'); }} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f766e] to-[#f4a261] text-sm font-bold text-white shadow-lg shadow-teal-900/20">PN</span>
            <span><span className={`block text-sm font-bold ${isScrolled ? 'text-[#142629]' : 'text-white'}`}>Prasad Narkhede</span><span className={`block text-xs ${isScrolled ? 'text-[#687976]' : 'text-[#b6c7c1]'}`}>Cloud & DevOps Engineer</span></span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(item => <button key={item.href} onClick={() => scrollToSection(item.href)} className={`text-sm font-medium transition-colors ${isScrolled ? 'text-[#536865] hover:text-[#0f766e]' : 'text-[#d5e1dc] hover:text-[#8de5d7]'}`}>{item.label}</button>)}
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <a href="https://github.com/prasadnar100699" target="_blank" rel="noreferrer" aria-label="GitHub" className={`rounded-lg p-2 ${isScrolled ? 'text-[#536865] hover:bg-[#e9e5da]' : 'text-[#d5e1dc] hover:bg-white/10'}`}><Github className="h-5 w-5"/></a>
            <Button onClick={() => window.open(RESUME_URL, '_blank', 'noopener,noreferrer')} size="sm" className="bg-[#0f766e] text-white hover:bg-[#15998c]"><Download className="mr-2 h-4 w-4"/>Resume</Button>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(value => !value)} className={`md:hidden ${isScrolled ? 'text-[#142629]' : 'text-white hover:bg-white/10 hover:text-white'}`} aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}>
            {isMobileMenuOpen ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}
          </Button>
        </div>
        <AnimatePresence>
          {isMobileMenuOpen && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-[#e6e0d3] bg-[#fffef9] pb-4 md:hidden">
            {navItems.map(item => <button key={item.href} onClick={() => scrollToSection(item.href)} className="block w-full px-3 py-3 text-left text-sm font-medium text-[#314946] hover:bg-[#f1eee5]">{item.label}</button>)}
            <div className="px-3 pt-3"><Button onClick={() => window.open(RESUME_URL, '_blank', 'noopener,noreferrer')} className="w-full bg-[#0f766e] text-white hover:bg-[#15998c]"><Download className="mr-2 h-4 w-4"/>Download resume</Button></div>
          </motion.div>}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}