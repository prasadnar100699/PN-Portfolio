'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BlogSection() {
  const blogPosts = [
    {
      title: 'From Third-Party Azure Hosting to Company-Managed AWS',
      excerpt: 'A practical migration story: inventorying workloads, establishing source control, moving applications in phases, validating the AWS environment, and modernizing only after the initial move is stable.',
      readTime: '8 min read',
      tags: ['AWS Migration', 'Cloud Operations', 'Modernization'],
      keywords: 'Azure to AWS, workload discovery, lift and shift, migration validation, cloud modernization',
      slug: 'first-devops-engineer-lessons',
      category: 'Cloud Migration'
    },
    {
      title: 'Repeatable CI/CD for PHP Applications with GitLab and AWS',
      excerpt: 'How source control, GitLab Runners, repository permissions, backups, and Jenkins/GitLab/GitHub Actions workflows create a safer path from code changes to production releases.',
      readTime: '10 min read',
      tags: ['GitLab', 'Jenkins', 'CI/CD', 'Git'],
      keywords: 'Self-hosted GitLab, GitLab Runners, Jenkins, GitHub Actions, deployment workflows',
      slug: 'php-cicd-gitlab-aws',
      category: 'DevOps Engineering'
    },
    {
      title: 'Choosing the Right Storage Pattern: EFS, Redis, and S3',
      excerpt: 'Why a small PHP application can stay on a simple EC2 and Nginx stack, an HRMS can use Docker Compose, and a multi-service ERP may benefit from Kubernetes.',
      readTime: '9 min read',
      tags: ['AWS Architecture', 'Docker', 'Kubernetes', 'Trade-offs'],
      keywords: 'EC2, LEMP, Docker Compose, Kubernetes, workload-based architecture',
      slug: 'aws-efs-latency-solutions',
      category: 'Architecture'
    },
    {
      title: 'Designing SSL Certificate Expiry Monitoring with AWS Lambda and SNS',
      excerpt: 'A practical approach to right-sizing EC2 from observed utilization, using Reserved Instances for stable workloads, moving suitable Windows workloads to Linux, and using AWS credits responsibly.',
      readTime: '7 min read',
      tags: ['AWS Cost', 'EC2', 'Linux', 'Optimization'],
      keywords: 'EC2 right-sizing, Reserved Instances, Windows to Linux, AWS Activate, cost management',
      slug: 'ssl-certificate-monitoring',
      category: 'Cloud Operations'
    }
  ];

  return (
    <section id="blog" className="py-20 bg-[#f1eee5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#142629] mb-4">Engineering Notes & Field Guides</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0f766e] to-[#f4a261] mx-auto mb-4"></div>
          <p className="text-lg text-[#61736f] max-w-3xl mx-auto">
            Practical notes from cloud migrations, delivery automation, workload architecture, and operating AWS infrastructure.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-[#fffef9] rounded-2xl border border-[#e6e0d3] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-[#e2f2ed] text-[#0f766e] text-xs font-medium rounded-full">
                    {post.category}
                  </span>

                  <div className="flex items-center text-[#71817d] text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#142629] mb-4 line-clamp-2 hover:text-[#0f766e] transition-colors">
                  {post.title}
                </h3>

                <p className="text-[#61736f] mb-6 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-[#f1eee5] text-[#536865] text-xs rounded-md flex items-center"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                <Button 
                  className="w-full bg-[#0f766e] hover:bg-[#15998c] text-white group"
                  onClick={() => window.open(`/blog/${post.slug}`, '_blank')}
                >
                  Read Full Article
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <div className="mt-4 p-3 bg-[#f5f2e9] rounded-lg">
                  <p className="text-xs text-[#61736f]">
                    <strong>Keywords:</strong> {post.keywords}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12"
        >
        </motion.div>
      </div>
    </section>
  );
}