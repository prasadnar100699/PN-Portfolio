'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, FileText, Send, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const RESUME_URL = 'https://raw.githubusercontent.com/prasadnar100699/PN-Portfolio/main/public/resume/PrasadNarkhede_Cloud_Devops_Engineer.pdf';

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(current => ({ ...current, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      const response = await fetch('https://formspree.io/f/mvgqyevv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error('Unable to submit message');
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactLinks = [
    { icon: Mail, label: 'Email', value: 'narkhedeprasad8@gmail.com', href: 'mailto:narkhedeprasad8@gmail.com' },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/prasad-narkhede', href: 'https://www.linkedin.com/in/prasad-narkhede-b14688164' },
    { icon: Github, label: 'GitHub', value: 'github.com/prasadnar100699', href: 'https://github.com/prasadnar100699' },
    { icon: FileText, label: 'Resume', value: 'Download PDF', href: RESUME_URL },
  ];

  return (
    <section id="contact" className="bg-[#fffdf7] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }} className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.22em] text-[#0f766e]">Let’s connect</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#142629] md:text-4xl">Have a cloud or DevOps challenge?</h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#0f766e]" />
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#61736f]">Open to conversations about AWS Cloud Engineer and DevOps Engineer opportunities, infrastructure projects, and engineering collaboration.</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .55 }} className="rounded-2xl border border-[#e6e0d3] bg-[#f1eee5] p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[#142629]">Send a message</h3>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label htmlFor="name">Name</Label><Input id="name" name="name" value={formData.name} onChange={handleInputChange} required className="mt-2 bg-white" placeholder="Your name"/></div>
                <div><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required className="mt-2 bg-white" placeholder="you@company.com"/></div>
              </div>
              <div><Label htmlFor="subject">Subject</Label><Input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required className="mt-2 bg-white" placeholder="Opportunity or project discussion"/></div>
              <div><Label htmlFor="message">Message</Label><textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={5} className="mt-2 w-full rounded-md border border-input bg-white px-3 py-2 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="How can we work together?"/></div>
              <Button type="submit" className="w-full bg-[#0f766e] text-white hover:bg-[#15998c]" size="lg" disabled={isSubmitting}><Send className="mr-2 h-4 w-4"/>{isSubmitting ? 'Sending…' : 'Send message'}</Button>
              {submitStatus === 'success' && <p role="status" className="text-sm text-emerald-700">Thanks — your message was sent.</p>}
              {submitStatus === 'error' && <p role="alert" className="text-sm text-red-600">Message could not be sent. Please try again or email me directly.</p>}
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}>
            <h3 className="text-xl font-bold text-[#142629]">Contact details</h3>
            <p className="mt-3 text-sm leading-7 text-[#61736f]">Based in Pune, Maharashtra, India. Connect with me about cloud infrastructure, DevOps automation, or suitable engineering opportunities.</p>
            <div className="mt-6 space-y-3">
              {contactLinks.map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} target={href.startsWith('mailto:') || href.startsWith('/') ? undefined : '_blank'} rel="noreferrer" className="group flex items-center gap-4 rounded-xl border border-[#e6e0d3] bg-white p-4 transition hover:border-[#8de5d7] hover:shadow-sm">
                  <span className="rounded-lg bg-[#e2f2ed] p-3 text-[#0f766e]"><Icon className="h-5 w-5"/></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-[#142629]">{label}</span><span className="block truncate text-sm text-[#71817d]">{value}</span></span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1"/>
                </a>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-[#102426] p-6 text-white">
              <p className="text-sm font-semibold text-[#f4a261]">Core focus</p>
              <p className="mt-2 text-sm leading-7 text-[#d5e1dc]">AWS infrastructure · Cloud migration · CI/CD automation · Docker & Kubernetes · Terraform · Monitoring & cost optimization</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}