'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Server, Shield, Code, GitBranch, Database, Workflow } from 'lucide-react';

const skillGroups = [
  { category: 'AWS Cloud', icon: Cloud, items: ['EC2, VPC, IAM', 'S3, RDS, EFS', 'ALB, Route 53, CloudFront', 'CloudWatch, Lambda', 'AWS Organizations'] },
  { category: 'Containers & Orchestration', icon: Server, items: ['Docker & Docker Compose', 'Multi-stage Docker builds', 'Kubernetes workloads', 'Deployments, Services, Ingress', 'ConfigMaps & Secrets'] },
  { category: 'CI/CD & GitOps', icon: Workflow, items: ['Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'Git, GitHub & GitLab administration', 'ArgoCD & Helm'] },
  { category: 'Infrastructure Automation', icon: GitBranch, items: ['Terraform & modules', 'Ansible', 'Infrastructure provisioning', 'Configuration automation', 'Bash & Python scripting'] },
  { category: 'Monitoring & Security', icon: Shield, items: ['Prometheus & Grafana', 'Amazon CloudWatch', 'IAM & Security Groups', 'Linux server hardening', 'Operational troubleshooting'] },
  { category: 'Systems & Data', icon: Database, items: ['Ubuntu & Amazon Linux', 'Windows Server', 'Nginx & Apache', 'MySQL, PostgreSQL', 'MongoDB & RabbitMQ'] },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#fffdf7] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }} className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.22em] text-[#0f766e]">Profile & capabilities</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#142629] md:text-4xl">About Me</h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#0f766e]" />
        </motion.div>

        <div className="mb-14 grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .55 }} className="rounded-2xl border border-[#e6e0d3] bg-[#f1eee5] p-7 sm:p-9">
            <h3 className="text-xl font-bold text-[#142629]">From cloud migration to platform engineering</h3>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[#61736f] sm:text-base">
              <p>I am a Cloud & DevOps Engineer at Tej IT Solutions, where I took ownership of establishing the organization’s cloud and DevOps foundation as its first and sole cloud engineer.</p>
              <p>My work has included moving workloads from a third-party Azure hosting provider to company-managed AWS, introducing source control and self-hosted GitLab, and standardizing application delivery with containers and CI/CD automation.</p>
              <p>I work across business applications including HRMS, Payroll, Enterprise ERP, Pharmaceutical ERP, and Sales Management platforms. I enjoy solving practical infrastructure problems through automation, clear architecture, operational visibility, and sensible cost decisions.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .55 }} className="rounded-2xl bg-[#102426] p-7 text-white sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-[.18em] text-[#f4a261]">How I approach engineering</p>
            <h3 className="mt-3 text-xl font-bold">Build it. Automate it. Operate it.</h3>
            <div className="mt-6 space-y-4">
              {['Understand workload and business requirements', 'Keep infrastructure repeatable and version controlled', 'Automate build, release, and recovery workflows', 'Monitor systems and troubleshoot from evidence', 'Balance reliability, security, and operating cost'].map((item, index) => (
                <div key={item} className="flex items-start gap-3 text-sm leading-6 text-[#d5e1dc]">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f766e]/30 text-xs font-bold text-[#f4a261]">{String(index + 1).padStart(2, '0')}</span>{item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}>
          <div className="mb-7 flex items-center gap-3"><Code className="h-5 w-5 text-[#0f766e]" /><h3 className="text-xl font-bold text-[#142629]">Technical Expertise</h3></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.article key={group.category} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }} whileHover={{ y: -3 }} className="rounded-xl border border-[#e6e0d3] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <div className="mb-4 flex items-center gap-3"><span className="rounded-lg bg-[#e2f2ed] p-2 text-[#0f766e]"><Icon className="h-5 w-5" /></span><h4 className="font-semibold text-[#142629]">{group.category}</h4></div>
                  <ul className="space-y-2">{group.items.map(item => <li key={item} className="flex items-start gap-2 text-sm text-[#61736f]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f4a261]"/>{item}</li>)}</ul>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}