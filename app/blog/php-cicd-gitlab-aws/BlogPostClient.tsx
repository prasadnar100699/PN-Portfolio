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
  title: 'Repeatable CI/CD for PHP Applications with GitLab and AWS',
  tags: ['GitLab CI/CD', 'PHP', 'AWS', 'Docker', 'Jenkins'],
  category: 'DevOps Engineering',
  content: `
# Repeatable CI/CD for PHP Applications with GitLab and AWS

## Introduction

PHP applications are often deployed by copying files directly to a server. That can work for a single small application, but it becomes difficult to manage when several repositories, environments, and release schedules are involved.

A reliable pipeline should make the release process visible and repeatable: code is versioned, a change is validated, an artifact is prepared, and deployment follows a known procedure.

## Challenges Faced

### Code and deployment steps are disconnected

When source code is not consistently version-controlled, it is difficult to identify exactly what changed or reproduce a previous release.

### Manual file uploads are fragile

File-by-file copying can leave an application in a mixed state if a deployment is interrupted. It also makes the release process dependent on individual knowledge.

### Multiple applications need consistent practices

Each application may have its own runtime, environment variables, web-server configuration, and deployment requirements. The goal is to standardize the workflow while keeping application-specific configuration separate.

## Solutions Implemented

### 1. Put the application in Git

Use a repository for each application, with a clear branch and release strategy. Keep application code and deployment configuration under version control, but never commit credentials or production secrets.

A self-hosted GitLab platform provides repository management and runners under the organization's control. GitHub Actions and Jenkins can also be used where they fit the repository and delivery environment.

### 2. Define pipeline stages

A practical pipeline can follow this sequence:

1. Check out the selected commit.
2. Validate PHP syntax and run the available automated tests.
3. Install production dependencies with Composer.
4. Build a release artifact or Docker image.
5. Store the artifact with an immutable version or commit identifier.
6. Deploy to the target environment.
7. Run a smoke test and report the deployment result.

Not every legacy PHP application will have a test suite on day one. Start with repeatable packaging and deployment, then add automated checks as the application becomes easier to test.

### 3. Keep environment configuration separate

Production database credentials, API keys, and other secrets belong in protected CI/CD variables or a dedicated secret store. Environment-specific configuration should not be baked into a source-code release.

### 4. Make deployment recoverable

Avoid deploying an untraceable `latest` artifact. Keep a known-good release so that a failed deployment can be rolled back to the previous version.

For file-based deployments, use a release directory and switch the active release only after the new files are ready. For containerized applications, deploy a versioned image tag and retain the previous image for rollback.

### 5. Treat AWS infrastructure as part of the workflow

The deployment target may be an EC2 instance behind Nginx or Apache, or a container-based runtime. Use IAM permissions scoped to the deployment task, restrict inbound access with security groups, and monitor the application after release.

## Lessons Learned

- **Version control comes first:** a pipeline is only as reliable as the source and configuration it deploys.
- **Build once, promote the same artifact:** avoid rebuilding different binaries for each environment.
- **Keep secrets out of Git:** use protected variables or a secret-management service.
- **Make rollback part of the design:** a release is not complete until recovery is understood.
- **Standardize the workflow, not the application:** legacy and modern PHP applications may need different packaging and runtime approaches.

## Key Outcomes

A Git-based pipeline gives the team a consistent path from code change to deployment, improves traceability, and reduces dependence on manual server-side steps. The exact stages should be adapted to each application's runtime, test coverage, and hosting model.

## Tools & Services Used

- **Source control:** Git, GitHub, self-hosted GitLab.
- **CI/CD:** GitLab CI/CD, GitLab Runners, Jenkins, GitHub Actions.
- **Application delivery:** PHP, Composer, Docker, Docker Compose.
- **Cloud & hosting:** AWS EC2, IAM, security groups, Nginx, Apache.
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