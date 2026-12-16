'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Server, Shield, Code, GitBranch, Database, Workflow } from 'lucide-react';

const skillGroups = [
  { category: 'AWS Cloud', icon: Cloud, items: ['EC2, VPC, IAM', 'S3, RDS, EFS', 'ALB, Route 53, CloudFront', 'CloudWatch, Lambda', 'AWS account operations'] },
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
            <h3 className="text-xl font-bold text-[#142629]">Building the cloud and DevOps foundation</h3>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[#61736f] sm:text-base">
              <p>I am a Cloud & DevOps Engineer at Tej IT Solutions and the company’s first and sole cloud engineer. My role has covered the full operational journey: understanding existing applications, moving workloads under company-managed AWS, and creating the source-control and deployment practices needed to operate them consistently.</p>
              <p>The migration was deliberately phased. I first recreated existing environments on AWS to reduce change risk, validated the workloads, and then improved individual applications where the requirements justified it. Alongside that, I introduced Git and GitHub, built an on-premises self-hosted GitLab platform with runners and access controls, and used Jenkins, GitLab CI/CD, and GitHub Actions for delivery workflows.</p>
              <p>My project work spans HRMS and Payroll, Enterprise ERP, a pharmaceutical ERP for a Burundi-based client, BDM and Sales Management, and PHP web applications. The common thread is choosing the simplest architecture that meets the workload: a lightweight EC2/LEMP setup for a small PHP app, Docker Compose for an application stack, and Kubernetes for a multi-service platform where independent deployment is useful. I focus on operational clarity, monitoring, and cost-aware decisions rather than adding complexity for its own sake.</p>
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

        <div className="mt-10 flex flex-col gap-2 border-t border-[#e6e0d3] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#0f766e]">Education</p>
            <p className="mt-1 text-sm font-semibold text-[#142629]">B.Sc. Computer Science</p>
            <p className="text-sm text-[#61736f]">M.J. College, Jalgaon · KBC North Maharashtra University · 2017–2022</p>
          </div>
        </div>
      </div>
    </section>
  );
}