'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Cloud, GitBranch, Shield, Boxes, Database, Workflow, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'Pharmaceutical ERP – Burundi',
    type: 'Professional project · Cloud architecture & deployment',
    description: 'Designed the cloud architecture for a pharmaceutical ERP serving approximately 200 users. The application landscape includes five Java Spring Boot backend services, three Angular frontends, one React frontend, and RabbitMQ for asynchronous messaging.',
    tags: ['AWS', 'Kubernetes', 'Docker', 'S3 & CDN', 'RabbitMQ', 'Prometheus', 'Grafana'],
    icon: Cloud,
    gradient: 'from-[#0f766e] to-[#8de5d7]',
    features: ['Separated static frontend delivery from backend compute', 'Containerized backend services for independent deployment', 'Prometheus and Grafana for service and infrastructure visibility'],
    href: '/projects/aws-infrastructure',
    github: '',
  },
  {
    title: 'HRMS & Payroll Platform',
    type: 'Professional project · Containerization & CI/CD',
    description: 'Worked on the deployment workflow for a Node.js, React, and MySQL HRMS and Payroll platform. The application was containerized and supported by an automated Jenkins delivery pipeline.',
    tags: ['AWS', 'Node.js', 'React', 'MySQL', 'Docker Compose', 'Jenkins'],
    icon: Database,
    gradient: 'from-[#536b75] to-[#91a6a0]',
    features: ['Multi-stage Docker builds with separate build and runtime stages', 'Docker Compose to coordinate application services', 'Jenkins pipeline to build, package, and deploy releases'],
    href: '/projects/devops-transformation',
    github: '',
  },
  {
    title: 'Enterprise ERP – Cloud Modernization',
    type: 'Professional project · Architecture design',
    description: 'Designed an AWS deployment approach for a Java and Angular enterprise ERP backed by MySQL, with a focus on separating frontend delivery, application processing, and database access.',
    tags: ['AWS', 'Java', 'Angular', 'MySQL', 'Linux', 'Cloud Architecture'],
    icon: Boxes,
    gradient: 'from-[#26766a] to-[#f4a261]',
    features: ['Workload-specific AWS architecture', 'Clear separation between application and data tiers', 'Deployment and operational requirements documented'],
    href: '/projects/aws-infrastructure',
    github: '',
  },
  {
    title: 'BDM & Sales Management Platform',
    type: 'Professional project · Infrastructure automation',
    description: 'Applied reusable cloud deployment patterns to a Laravel, React, and MySQL sales platform, using Terraform to provision repeatable environments for individual clients.',
    tags: ['AWS', 'Terraform', 'Laravel', 'React', 'MySQL'],
    icon: Shield,
    gradient: 'from-[#c16c3d] to-[#f4a261]',
    features: ['Reusable infrastructure patterns', 'Terraform-based environment provisioning', 'Per-client environment separation'],
    href: '/projects/client-isolation',
    github: '',
  },
  {
    title: 'PHP Web Application – LEMP Deployment',
    type: 'Professional project · Production deployment',
    description: 'Deployed a small PHP application on AWS EC2 using a Linux, Nginx, PHP, and MySQL stack. Kept the design intentionally lightweight and used Nginx path-based routing.',
    tags: ['AWS EC2', 'Linux', 'Nginx', 'PHP', 'MySQL'],
    icon: Server,
    gradient: 'from-[#315b62] to-[#0f766e]',
    features: ['Single-tier deployment matched to a small workload', 'Nginx path-based routing', 'Linux-based application hosting'],
    href: '/projects/devops-transformation',
    github: '',
  },
  {
    title: 'Self-Hosted DevOps Platform',
    type: 'Professional initiative · Internal engineering foundation',
    description: 'Established the company’s source-control and delivery foundation with GitHub and self-hosted GitLab on on-premises infrastructure, including repositories, runners, access controls, backups, and CI/CD workflows.',
    tags: ['Git', 'GitHub', 'GitLab CE', 'GitLab Runners', 'Jenkins', 'CI/CD'],
    icon: Workflow,
    gradient: 'from-[#315b62] to-[#0f766e]',
    features: ['Centralized repository and permission management', 'Self-hosted runners and CI/CD workflows', 'Backup and access administration'],
    href: '/projects/devops-transformation',
    github: '',
  },
  {
    title: 'Enterprise Cloud-Native Microservices & GitOps Platform',
    type: 'Personal project',
    description: 'An independent engineering project exploring cloud-native microservices, Kubernetes deployment patterns, Infrastructure as Code, and GitOps workflows.',
    tags: ['Kubernetes', 'Terraform', 'GitOps', 'Microservices'],
    icon: GitBranch,
    gradient: 'from-[#6e617d] to-[#b18b79]',
    features: ['Cloud-native architecture exploration', 'Infrastructure as Code', 'GitOps-oriented delivery concepts'],
    href: '',
    github: 'https://github.com/prasadnar100699',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#f1eee5] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }} className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.22em] text-[#0f766e]">Selected work</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#142629] md:text-4xl">Projects & Engineering Work</h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#0f766e]" />
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#61736f]">A selection of professional application deployments, cloud architecture work, and independent engineering projects.</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }} whileHover={{ y: -4 }} className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6e0d3] bg-[#fffef9] shadow-sm transition-shadow hover:shadow-xl">
                <div className={`h-1.5 bg-gradient-to-r ${project.gradient}`} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex items-start gap-3">
                    <span className={`rounded-xl bg-gradient-to-br ${project.gradient} p-3 text-white shadow-sm`}><Icon className="h-5 w-5" /></span>
                    <div><p className="text-xs font-semibold uppercase tracking-wide text-[#0f766e]">{project.type}</p><h3 className="mt-1 text-lg font-bold leading-snug text-[#142629]">{project.title}</h3></div>
                  </div>
                  <p className="flex-1 text-sm leading-7 text-[#61736f]">{project.description}</p>
                  <div className="my-5 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-full bg-[#f1eee5] px-3 py-1 text-xs font-medium text-[#61736f]">{tag}</span>)}</div>
                  <ul className="mb-6 space-y-2">{project.features.map(feature => <li key={feature} className="flex gap-2 text-sm text-[#61736f]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f766e]"/>{feature}</li>)}</ul>
                  <div className="flex gap-3 border-t border-[#ece7dc] pt-4">
                    {project.href && <Button size="sm" variant="outline" className="flex-1 border-[#d6cdbd]" onClick={() => window.location.assign(project.href)}><ExternalLink className="mr-2 h-4 w-4"/>Case study</Button>}
                    {project.github && <Button size="sm" className="flex-1 bg-[#102426] text-white hover:bg-[#24514e]" onClick={() => window.open(project.github, '_blank', 'noopener,noreferrer')}><Github className="mr-2 h-4 w-4"/>GitHub</Button>}
                    {!project.href && !project.github && <span className="text-xs text-[#71817d]">Project overview</span>}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}