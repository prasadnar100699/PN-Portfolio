'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Code } from '@/components/ui/code';
import { Cloud, Zap, AlertTriangle, Server } from 'lucide-react';
import MarkdownRenderer from '@/components/MarkdownRenderer';

const sections = [
  { id: 'introduction', title: 'Introduction', icon: <Cloud className="w-5 h-5" /> },
  { id: 'the-problem', title: 'The Problem', icon: <AlertTriangle className="w-5 h-5" /> },
  { id: 'the-solution', title: 'The Solution', icon: <Zap className="w-5 h-5" /> },
  { id: 'results', title: 'Results', icon: <Server className="w-5 h-5" /> },
  { id: 'lessons-learned', title: 'Lessons Learned', icon: <Zap className="w-5 h-5" /> },
];

const post = {
  title: 'Choosing the Right Storage Pattern: EFS, Redis, and S3',
  tags: ['Amazon EFS', 'Amazon S3', 'Redis', 'AWS Architecture'],
  category: 'Cloud Architecture',
  content: `
# Choosing the Right Storage Pattern: EFS, Redis, and S3

## Introduction

Shared storage, application sessions, cache data, and user uploads are different problems. They may all look like files or data to an application, but they have different access patterns and operational requirements.

Choosing one storage service for every purpose can create unnecessary latency, contention, and cost. A better approach is to select the service based on how the application reads and writes the data.

## The Problem

### Shared files are not the same as session state

Amazon EFS provides a shared file system that can be mounted by multiple compute instances. It is useful when several application servers need access to the same files.

Session data, however, is frequently read and updated by application requests. A network file-system round trip for every session operation may not be the best fit for a high-frequency access pattern.

### Object uploads have a different lifecycle

Images, documents, and other user-generated files are objects. They often need durable storage, controlled access, lifecycle policies, and the ability to be delivered independently from the application server.

### Temporary cache data should be disposable

Cache entries are usually short-lived and can be recreated. Placing high-churn cache files on shared storage can add I/O that the application does not need to persist.

## The Solution

### 1. Use EFS for shared file-system requirements

EFS is a fit when multiple Linux instances need a common directory tree, shared application assets, or files that must be accessed through normal file-system operations.

Before choosing it, review throughput mode, performance mode, access patterns, file sizes, concurrency, and the impact of network I/O on the application.

### 2. Consider Redis for session and cache workloads

A managed Redis-compatible cache such as Amazon ElastiCache can be a better fit for frequently accessed session state and cache entries.

The application must be configured to use the cache, and the design should define key expiration, eviction behaviour, authentication, network access, and what happens when the cache is unavailable.

### 3. Use S3 for object storage

Amazon S3 is designed for object storage such as uploaded documents, images, backups, and generated exports.

A typical application flow is:

1. The application authenticates the user and authorizes the upload.
2. The application generates a short-lived pre-signed URL or accepts the file through a controlled upload endpoint.
3. The client uploads the object to a private S3 bucket.
4. The application stores the object key and metadata in its database.
5. Downloads are served through an authorized application flow or a CDN where appropriate.

Use Block Public Access, least-privilege IAM, encryption, lifecycle policies, and versioning where the data-retention requirements justify them.

### 4. Keep the boundaries clear

A useful starting point is:

- **EFS:** shared file-system access.
- **Redis / ElastiCache:** frequently accessed session state and disposable cache data.
- **S3:** durable object storage for uploads and generated files.

This is a design pattern, not a rule that every application must use all three services. The simplest suitable design is usually the best one.

## Results

The expected benefits of matching storage to access patterns are clearer performance characteristics, less unnecessary shared-file I/O, independent object lifecycle management, and easier cost control.

Actual latency and cost improvements should be measured in the target workload. They depend on file sizes, request rates, network layout, cache hit ratio, EFS throughput configuration, and application behaviour.

## Lessons Learned

- Choose storage based on the access pattern, not just the data type.
- Avoid using a shared file system as a universal cache.
- Keep object storage private and grant access through narrowly scoped permissions.
- Define cache expiry and failure behaviour before moving sessions.
- Measure application latency and storage metrics before and after a change.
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