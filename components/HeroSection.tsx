'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Linkedin, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RESUME_URL = 'https://raw.githubusercontent.com/prasadnar100699/PN-Portfolio/main/public/resume/PrasadNarkhede_Cloud_Devops_Engineer.pdf';

export function HeroSection() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };



  return (
    <section id="home" className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-[#102426] px-4 pb-24 pt-28 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#174e4a] via-[#102426] to-[#102426]" />
      <div className="absolute inset-0 -z-10 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.12) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
      <div className="absolute -left-32 top-24 -z-10 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-[#f4a261]/10 blur-3xl" />

      <div className="hero-3d-scene" aria-hidden="true">
        <div className="hero-3d-glow" />
        <motion.div className="hero-3d-orb" animate={{ y: [0, -16, 0], rotate: [0, 8, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}>
          <span className="hero-3d-orb-shine" />
        </motion.div>
        <motion.div className="hero-3d-ring hero-3d-ring-one" animate={{ rotateZ: 360 }} transition={{ duration: 34, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="hero-3d-ring hero-3d-ring-two" animate={{ rotateZ: -360 }} transition={{ duration: 48, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="hero-3d-cube hero-3d-cube-one" animate={{ rotateX: [0, 360], rotateY: [0, 180], y: [0, -12, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
          <i className="cube-face cube-front" /><i className="cube-face cube-back" /><i className="cube-face cube-right" /><i className="cube-face cube-left" /><i className="cube-face cube-top" /><i className="cube-face cube-bottom" />
        </motion.div>
        <motion.div className="hero-3d-cube hero-3d-cube-two" animate={{ rotateX: [360, 0], rotateY: [0, 360], y: [0, 10, 0] }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}>
          <i className="cube-face cube-front" /><i className="cube-face cube-back" /><i className="cube-face cube-right" /><i className="cube-face cube-left" /><i className="cube-face cube-top" /><i className="cube-face cube-bottom" />
        </motion.div>
        <span className="hero-3d-node hero-3d-node-one" />
        <span className="hero-3d-node hero-3d-node-two" />
        <span className="hero-3d-node hero-3d-node-three" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.3fr_.7fr]">
        <div className="text-center lg:text-left">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm text-[#8de5d7]">
            <span className="h-2 w-2 rounded-full bg-teal-300" />
            Cloud & DevOps Engineer · Pune, India
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .08 }} className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
            Prasad <span className="bg-gradient-to-r from-[#8de5d7] via-[#f4a261] to-[#fff1d8] bg-clip-text text-transparent">Narkhede</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .16 }} className="mt-6 max-w-2xl text-lg leading-8 text-[#d5e1dc] sm:text-xl">
            I help teams move from manually managed infrastructure to repeatable cloud operations. My work spans phased Azure-to-AWS migrations, Git-based source control, CI/CD automation, containerized applications, Infrastructure as Code, monitoring, and practical AWS cost optimization.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .23 }} className="mt-4 max-w-2xl text-sm leading-7 text-[#b6c7c1] sm:text-base">
            At Tej IT Solutions, I am the first and sole Cloud & DevOps Engineer. I introduced source control and deployment workflows, then modernized workloads based on each application's needs — not by forcing every project onto the same architecture.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .3 }} className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button onClick={scrollToProjects} size="lg" className="bg-[#0f766e] px-6 text-white hover:bg-[#15998c]">
              Explore projects <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button onClick={() => window.open(RESUME_URL, '_blank', 'noopener,noreferrer')} size="lg" variant="outline" className="border-[#52706d] bg-white/5 px-6 text-white hover:border-[#8de5d7] hover:bg-white/10 hover:text-white">
              Download resume <Download className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-[#b6c7c1] lg:justify-start">
            <a className="inline-flex items-center gap-2 transition hover:text-white" href="https://www.linkedin.com/in/prasad-narkhede-b14688164" target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            <span className="text-[#b6c7c1]">/</span>
            <a className="inline-flex items-center gap-2 transition hover:text-white" href="https://github.com/prasadnar100699" target="_blank" rel="noreferrer"><Github className="h-4 w-4" /> GitHub</a>
            <span className="text-[#b6c7c1]">/</span>
            <a className="transition hover:text-white" href="mailto:narkhedeprasad8@gmail.com">narkhedeprasad8@gmail.com</a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, scale: .96, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .7, delay: .2 }} className="mx-auto w-full max-w-md">
          <div className="rounded-2xl border border-[#355456] bg-[#183537]/90 p-5 shadow-2xl shadow-[#071b1d]/50 backdrop-blur">
            <div className="mb-5 flex items-center justify-between border-b border-[#355456] pb-4">
              <div className="flex gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300"/><span className="h-2.5 w-2.5 rounded-full bg-teal-300"/></div>
              <span className="font-mono text-xs text-[#8aa09d]">engineering.profile</span>
            </div>
            <div className="space-y-4 font-mono text-sm">
              <p className="text-[#8aa09d]">// how I approach delivery</p>
              {[
                ['migration', 'Azure → AWS', 'text-amber-300'],
                ['source', 'GitHub & self-hosted GitLab', 'text-[#8de5d7]'],
                ['delivery', 'Jenkins · GitLab CI · Actions', 'text-sky-300'],
                ['platform', 'Docker · Kubernetes', 'text-violet-300'],
                ['operations', 'Terraform · Ansible · Monitoring', 'text-[#8de5d7]'],
              ].map(([key, value, color]) => (
                <div key={key} className="flex items-center gap-3 rounded-lg border border-[#355456] bg-[#102426]/70 px-3 py-3">
                  <span className={color}>›</span><span className="text-[#8aa09d]">{key.padEnd(13, ' ')}</span><span className="text-[#f5f2e9]">{value}</span>
                </div>
              ))}
              <div className="border-t border-[#355456] pt-4 text-xs leading-6 text-[#b6c7c1]">
                <span className="text-[#8de5d7]">status:</span> building, automating, improving
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-6 left-0 right-0 hidden justify-center gap-3 px-4 text-xs text-[#8aa09d] md:flex">
        {['Cloud infrastructure', 'Automation', 'CI/CD', 'Infrastructure as Code', 'Observability'].map((item) => <span key={item} className="rounded-full border border-[#355456] bg-[#183537]/70 px-3 py-1.5">{item}</span>)}
      </div>
    </section>
  );
}