'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Zap } from 'lucide-react';

export function ExperienceSection() {
  const experience = {
    company: 'Tej IT Solutions (Tej Group)',
    position: 'Cloud & DevOps Engineer',
    period: 'Mar 2025 – Present',
    location: 'Pune, India',
    type: 'Full-time · First & Sole Cloud Engineer',
    achievements: [
      'Led a phased migration of client and internal workloads from a third-party Azure hosting provider to company-managed AWS. Recreated existing environments first, validated application behaviour, and then modernized selected workloads based on their requirements.',
      'Introduced Git-based source control where none existed, using GitHub and an on-premises self-hosted GitLab. Administered repositories, GitLab Runners, permissions, access controls, and backups.',
      'Built and maintained application delivery workflows with Jenkins, GitLab CI/CD, and GitHub Actions. Replaced manual release steps with repeatable pipelines and containerized applicable workloads using Docker and Docker Compose.',
      'Used Terraform for infrastructure provisioning and Ansible for server configuration. Adopted Kubernetes for selected multi-service workloads where independent deployment and orchestration justified the operational overhead.',
      'Set up Prometheus and Grafana for infrastructure and application visibility. Improved AWS cost efficiency through EC2 right-sizing based on observed utilization, Reserved Instances for stable workloads, suitable Windows-to-Linux migrations, and AWS Activate / Founders credits.',
    ],
    keywords: 'AWS · Azure-to-AWS Migration · GitHub · Self-hosted GitLab · Jenkins · GitLab CI/CD · GitHub Actions · Docker · Kubernetes · Terraform · Ansible · Prometheus · Grafana',
  };

  return (
    <section id="experience" className="bg-[#f1eee5] py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }} className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.22em] text-[#0f766e]">Career journey</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#142629] md:text-4xl">Professional Experience</h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#0f766e]" />
        </motion.div>

        <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} className="overflow-hidden rounded-2xl border border-[#e6e0d3] bg-[#fffef9] shadow-sm">
          <div className="h-1.5 bg-gradient-to-r from-blue-600 via-[#8de5d7] to-[#f4a261]" />
          <div className="p-6 sm:p-9">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div>
                <span className="inline-flex rounded-full bg-[#e2f2ed] px-3 py-1 text-xs font-semibold text-[#0f766e]">{experience.type}</span>
                <h3 className="mt-4 text-2xl font-bold text-[#142629]">{experience.position}</h3>
                <p className="mt-1 text-lg font-medium text-[#314946]">{experience.company}</p>
              </div>
              <div className="space-y-2 text-sm text-[#71817d] sm:text-right">
                <p className="flex items-center gap-2 sm:justify-end"><Calendar className="h-4 w-4" />{experience.period}</p>
                <p className="flex items-center gap-2 sm:justify-end"><MapPin className="h-4 w-4" />{experience.location}</p>
              </div>
            </div>
            <div className="my-7 border-t border-[#ece7dc]" />
            <ul className="space-y-4">
              {experience.achievements.map((item, index) => (
                <motion.li key={item} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }} className="flex items-start gap-3 text-sm leading-7 text-[#61736f] sm:text-base">
                  <Zap className="mt-1 h-4 w-4 shrink-0 text-[#0f766e]" />{item}
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl bg-[#f5f2e9] px-4 py-3 text-xs leading-6 text-[#71817d]">
              <span className="font-semibold text-[#314946]">Focus areas:</span> {experience.keywords}
            </div>
          </div>
        </motion.article>

        <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55, delay: .08 }} className="mt-5 rounded-2xl border border-[#e6e0d3] bg-[#fffef9] p-6 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#71817d]">Earlier experience</p>
              <h3 className="mt-1 text-lg font-bold text-[#142629]">Software Trainee</h3>
              <p className="text-sm font-medium text-[#314946]">Edmuler Digital Solutions</p>
            </div>
            <div className="text-sm text-[#71817d] sm:text-right">
              <p className="flex items-center gap-2 sm:justify-end"><Calendar className="h-4 w-4" />May 2024 – Jan 2025</p>
              <p className="mt-1 flex items-center gap-2 sm:justify-end"><MapPin className="h-4 w-4" />India</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-[#61736f]">
            <li>• Contributed to the Accounts module of a college ERP application.</li>
            <li>• Worked with CI/CD automation and GitHub Actions as part of the development workflow.</li>
          </ul>
        </motion.article>
      </div>
    </section>
  );
}