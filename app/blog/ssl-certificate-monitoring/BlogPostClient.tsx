'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, Zap, AlertTriangle, Server, Bell } from 'lucide-react';
import MarkdownRenderer from '@/components/MarkdownRenderer';

const sections = [
  { id: 'introduction', title: 'Introduction', icon: <Cloud className="w-5 h-5" /> },
  { id: 'the-problem', title: 'The Problem', icon: <AlertTriangle className="w-5 h-5" /> },
  { id: 'the-solution', title: 'The Solution', icon: <Zap className="w-5 h-5" /> },
  { id: 'results', title: 'Results', icon: <Server className="w-5 h-5" /> },
  { id: 'lessons-learned', title: 'Lessons Learned', icon: <Zap className="w-5 h-5" /> },
  { id: 'tools-services-used', title: 'Tools & Services Used', icon: <Cloud className="w-5 h-5" /> },
  { id: 'architecture-diagram', title: 'Architecture Diagram', icon: <Bell className="w-5 h-5" /> },
];

const post = {
  title: 'Designing SSL Certificate Expiry Monitoring with AWS Lambda and SNS',
  tags: ['AWS Lambda', 'Amazon EventBridge', 'Amazon SNS', 'CloudWatch'],
  category: 'Cloud Operations',
  content: `
# Designing SSL Certificate Expiry Monitoring with AWS Lambda and SNS

## Introduction

An expired TLS certificate can interrupt HTTPS access and create an avoidable production incident. Certificate expiry should therefore be treated as an operational signal, not something that depends on someone remembering to open a console.

A lightweight monitoring workflow can periodically inspect certificate metadata and notify the responsible team before expiry.

## The Problem

### Certificates are easy to overlook

Certificates may be attached to different applications, load balancers, and domains. Imported certificates can also be managed separately from certificates issued directly through AWS Certificate Manager.

### Manual checks do not scale well

A spreadsheet or occasional console review can become stale. A useful monitor needs a schedule, a consistent expiry threshold, and a notification path that reaches an owner.

## The Solution

A serverless monitoring pattern can use AWS Lambda, EventBridge, SNS, and CloudWatch.

### 1. Discover the certificates

A Lambda function can use the AWS SDK for Python (boto3) to list certificates in the relevant AWS account and region, then inspect each certificate's domain name, status, and expiry timestamp.

Remember that ACM certificates are regional resources. The function should run in each region that contains certificates you need to monitor, or the design should explicitly centralize the inventory.

### 2. Calculate days remaining

For each certificate, calculate the number of days between the current UTC time and its expiry timestamp. Compare that value with a configurable warning threshold, such as 30, 15, or 7 days.

The threshold should be configurable rather than hard-coded so that teams can adapt it to renewal lead times and change-management processes.

### 3. Publish an alert

When a certificate reaches the warning threshold, publish a notification to an Amazon SNS topic. The message should include:

- Domain name.
- Certificate ARN or identifier.
- AWS account and region.
- Expiry date and days remaining.
- The team or service responsible for renewal.

SNS can fan out notifications to subscribed email endpoints or other supported targets. Keep ownership and escalation rules clear so alerts do not become unowned noise.

### 4. Schedule the check

Amazon EventBridge can invoke the Lambda function on a daily schedule. A daily check is a simple starting point; the interval should match the operational requirements.

### 5. Monitor the monitor

Send Lambda logs to CloudWatch Logs and create alarms for repeated function errors or missed executions. A monitoring system that fails silently can create the same risk it was designed to prevent.

## Results

The intended outcome is earlier visibility into upcoming certificate expirations, a repeatable review process, and fewer surprises during production operations.

Before calling a system successful, verify that it covers the required accounts and regions, handles pagination and API errors, avoids duplicate alert noise, and has an assigned renewal owner. Do not treat an alert being sent as proof that a certificate was renewed.

## Lessons Learned

- Inventory certificates across all relevant accounts and regions.
- Include imported certificates where they are part of the environment.
- Make warning thresholds configurable.
- Include enough context in alerts for an engineer to take action.
- Monitor Lambda failures and notification delivery.
- Keep certificate renewal as a separate, controlled action unless automated renewal is explicitly supported.

## Tools & Services Used

- **AWS Lambda:** scheduled certificate inspection.
- **Amazon EventBridge:** recurring invocation.
- **Amazon SNS:** notification fan-out.
- **AWS Certificate Manager:** certificate inventory and metadata.
- **Amazon CloudWatch:** logs, metrics, and function-failure alarms.

## Architecture Diagram

The workflow is straightforward: EventBridge invokes Lambda, Lambda checks certificate metadata, and expiring certificates trigger an SNS notification. CloudWatch provides operational visibility into the monitoring function.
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