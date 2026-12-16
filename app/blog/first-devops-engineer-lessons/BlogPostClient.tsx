'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, Zap, AlertTriangle, Server, Users } from 'lucide-react';
import MarkdownRenderer from '@/components/MarkdownRenderer';

const sections = [
  { id: 'introduction', title: 'Introduction', icon: <Cloud className="w-5 h-5" /> },
  { id: 'challenges-faced', title: 'Challenges Faced', icon: <AlertTriangle className="w-5 h-5" /> },
  { id: 'solutions-implemented', title: 'Solutions Implemented', icon: <Zap className="w-5 h-5" /> },
  { id: 'lessons-learned', title: 'Lessons Learned', icon: <Users className="w-5 h-5" /> },
  { id: 'key-outcomes', title: 'Key Outcomes', icon: <Server className="w-5 h-5" /> },
  { id: 'tools-services-used', title: 'Tools & Services Used', icon: <Cloud className="w-5 h-5" /> },
];

const post = {
  title: 'From Third-Party Azure Hosting to Company-Managed AWS',
  tags: ['AWS Migration', 'Cloud Operations', 'Git', 'Modernization'],
  category: 'Cloud Migration',
  content: `
# From Third-Party Azure Hosting to Company-Managed AWS

## Introduction

At Tej IT Solutions, client and internal applications were previously hosted and supported by a third-party Azure provider. Bringing those workloads under company-managed AWS meant more than changing the hosting platform: it also required a safer way to manage code, releases, infrastructure, and day-to-day operations.

As the first and sole Cloud & DevOps Engineer, I approached the work as a phased migration followed by application-specific modernization.

## Challenges Faced

### External hosting dependency

Infrastructure changes and operational support depended on an external provider. Moving to company-managed AWS gave the team more direct control over environments and releases.

### No established source-control workflow

Code was not consistently managed through a shared Git workflow. That made changes harder to trace, review, reproduce, and roll back.

### Manual application delivery

Deployments relied on manual server-side steps. The process needed to become repeatable without disrupting applications that were already in use.

### Different applications had different needs

The environment included PHP applications, HRMS and Payroll, Enterprise ERP, Sales Management, and a multi-service pharmaceutical ERP. A single deployment pattern would not have been appropriate for every workload.

## Solutions Implemented

### 1. Establish source control first

Introduced Git and GitHub, then established self-hosted GitLab on on-premises infrastructure for centralized repository management. The platform included project and repository administration, GitLab Runners, access controls, permissions, and backups.

### 2. Migrate in phases

The migration began by understanding each workload and recreating its existing topology on AWS. This lift-and-shift stage reduced the number of simultaneous changes and helped separate migration issues from redesign issues.

After workloads were moved, they could be stabilized and improved based on application requirements and operational observations.

### 3. Standardize delivery workflows

Introduced automated build and deployment workflows using Jenkins, GitLab CI/CD, and GitHub Actions. Docker and Docker Compose were used for applications suited to containerized delivery.

### 4. Modernize selectively

The HRMS and Payroll platform used Docker Compose and Jenkins. The multi-service pharmaceutical ERP architecture used Kubernetes, with RabbitMQ for asynchronous messaging and S3/CDN delivery for frontend assets. A smaller PHP application remained on a straightforward EC2 and LEMP deployment.

### 5. Improve operations and cost awareness

Terraform and Ansible supported repeatable infrastructure and configuration work. Prometheus, Grafana, and CloudWatch supported monitoring. Cost work focused on right-sizing from observed utilization, Reserved Instances for stable workloads, suitable Windows-to-Linux moves, and AWS credit programs.

## Lessons Learned

### Separate migration risk from redesign risk

Moving an application as-is first makes it easier to identify whether a problem came from the migration or from a new architecture.

### Source control is a foundation, not an optional extra

Versioned code and configuration make deployments traceable and recovery more practical.

### Standardize the workflow, not every architecture

Shared practices such as Git, CI/CD, monitoring, and infrastructure automation can support many applications. The runtime architecture should still fit each workload.

### Measure before optimizing

Resource sizing and cost decisions should be based on utilization and application requirements, not assumptions about what every application needs.

## Key Outcomes

- Brought client and internal workloads under company-managed AWS operations.
- Established GitHub and self-hosted GitLab as shared source-control foundations.
- Introduced repeatable delivery workflows using Jenkins, GitLab CI/CD, and GitHub Actions.
- Applied Docker, Docker Compose, and Kubernetes selectively across different application types.
- Improved infrastructure visibility and introduced more deliberate cost-management practices.

## Tools & Services Used

- **Cloud:** AWS, EC2, VPC, IAM, S3, RDS, Route 53, CloudWatch.
- **Source control & CI/CD:** Git, GitHub, self-hosted GitLab, GitLab Runners, Jenkins, GitHub Actions.
- **Containers & automation:** Docker, Docker Compose, Kubernetes, Terraform, Ansible.
- **Monitoring:** Prometheus and Grafana.
  `,
};

export default function BlogPostClient() {
  const [activeSection, setActiveSection] = useState('introduction');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      const sectionElements = sections.map((section) => ({
        id: section.id,
        offsetTop: document.getElementById(section.id)?.offsetTop || 0,
      }));

      const currentSection = sectionElements.reduce((prev, curr) => {
        return curr.offsetTop <= scrollPosition && curr.offsetTop > prev.offsetTop ? curr : prev;
      }, { id: 'introduction', offsetTop: 0 });

      setActiveSection(currentSection.id);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 pt-24 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white shadow-lg p-6 fixed md:sticky top-24 h-auto md:h-screen">
        <ScrollArea className="h-[calc(100vh-6rem)]">
          <nav>
            <ul className="space-y-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <Link
                    href={`#${section.id}`}
                    className={`flex items-center p-2 rounded-lg text-gray-700 hover:bg-blue-100 transition-colors ${
                      activeSection === section.id ? 'bg-blue-200 text-blue-900 font-semibold' : ''
                    }`}
                  >
                    {section.icon}
                    <span className="ml-3">{section.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </ScrollArea>
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
        <div className="flex items-center gap-4 mb-8 text-gray-600">
          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
            {post.category}
          </span>
        </div>

        <MarkdownRenderer content={post.content} />

        {/* Tags */}
        <section id="tags" className="mt-12">
          <h2 className="text-2xl font-semibold text-blue-900 mb-4">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}