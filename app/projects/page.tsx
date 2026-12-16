import { Metadata } from 'next';
import { Cloud, Server, Shield, GitBranch, Database, Workflow } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Projects | Prasad Narkhede - Cloud & DevOps Engineer',
  description: 'Professional cloud migration, AWS architecture, CI/CD, containerization, and infrastructure automation work.',
  keywords: 'AWS Projects, DevOps Portfolio, Cloud Migration, GitLab CI/CD, Docker, Kubernetes, Terraform',
};

const projects = [
  {
    title: 'Pharmaceutical ERP – Burundi',
    type: 'Professional project · Architecture & deployment',
    description: 'Designed the cloud architecture for an ERP supporting approximately 200 users, with five Java Spring Boot backend services, three Angular frontends, one React frontend, and RabbitMQ messaging.',
    details: 'S3/CDN frontend delivery · Docker · Kubernetes · Prometheus · Grafana',
    icon: Cloud,
  },
  {
    title: 'HRMS & Payroll Platform',
    type: 'Professional project · Containerization & CI/CD',
    description: 'Containerized a Node.js, React, and MySQL HRMS/Payroll application with multi-stage Docker builds and Docker Compose, and built a Jenkins workflow to build, package, and deploy releases.',
    details: 'AWS deployment design · Docker Compose · Jenkins',
    icon: Database,
  },
  {
    title: 'Enterprise ERP – Cloud Modernization',
    type: 'Professional project · Architecture design',
    description: 'Designed an AWS deployment approach for a Java and Angular ERP backed by MySQL, with separation between frontend delivery, application processing, and database access.',
    details: 'AWS · Linux · Java · Angular · MySQL',
    icon: Server,
  },
  {
    title: 'BDM & Sales Management Platform',
    type: 'Professional project · Infrastructure automation',
    description: 'Applied reusable cloud deployment patterns to a Laravel, React, and MySQL platform, using Terraform to provision repeatable environments for individual clients.',
    details: 'AWS · Terraform · Laravel · React · MySQL',
    icon: Shield,
  },
  {
    title: 'PHP Web Application – LEMP Deployment',
    type: 'Professional project · Production deployment',
    description: 'Deployed a small PHP application on AWS EC2 using a Linux, Nginx, PHP, and MySQL stack, with Nginx path-based routing and a deliberately lightweight single-tier design.',
    details: 'AWS EC2 · Linux · Nginx · PHP · MySQL',
    icon: Server,
  },
  {
    title: 'Self-Hosted DevOps Platform',
    type: 'Professional initiative · Internal engineering foundation',
    description: 'Established source-control and delivery foundations with GitHub and on-premises self-hosted GitLab, including repositories, runners, permissions, access controls, backups, and CI/CD workflows.',
    details: 'Git · GitHub · GitLab CE · GitLab Runners · Jenkins',
    icon: Workflow,
  },
  {
    title: 'Enterprise Cloud-Native Microservices & GitOps Platform',
    type: 'Personal project',
    description: 'An independent engineering project exploring cloud-native microservices, Kubernetes deployment patterns, Infrastructure as Code, and GitOps workflows.',
    details: 'Kubernetes · Terraform · GitOps · Microservices',
    icon: GitBranch,
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#fffdf7] pt-24">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.22em] text-[#0f766e]">Selected work</p>
          <h1 className="text-4xl font-bold tracking-tight text-[#142629]">Projects & Engineering Work</h1>
          <p className="mt-4 text-base leading-7 text-[#61736f]">
            A concise overview of professional application deployments, cloud architecture work, internal engineering initiatives, and an independent personal project. Architecture design and hands-on implementation are labelled separately.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article key={project.title} className="rounded-2xl border border-[#e6e0d3] bg-[#fffef9] p-6 shadow-sm">
                <div className="mb-4 flex items-start gap-3">
                  <span className="rounded-xl bg-[#e2f2ed] p-3 text-[#0f766e]"><Icon className="h-5 w-5" /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#0f766e]">{project.type}</p>
                    <h2 className="mt-1 text-xl font-bold text-[#142629]">{project.title}</h2>
                  </div>
                </div>
                <p className="text-sm leading-7 text-[#61736f]">{project.description}</p>
                <p className="mt-4 border-t border-[#ece7dc] pt-4 text-xs font-medium leading-6 text-[#71817d]">{project.details}</p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
