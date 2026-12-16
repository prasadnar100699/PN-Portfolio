import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | Prasad Narkhede - Cloud & DevOps Articles',
  description: 'Technical blog featuring AWS tutorials, DevOps best practices, infrastructure automation guides, and cloud architecture insights.',
  keywords: 'AWS Tutorials, DevOps Blog, Cloud Architecture, Terraform Guides, CI/CD Best Practices',
};

export default function BlogPage() {
  const blogPosts = [
    {
      title: 'From Third-Party Azure Hosting to Company-Managed AWS',
      excerpt: 'A phased migration approach covering workload discovery, source control, lift-and-shift, validation, stabilization, and application-specific modernization.',
      tags: ['AWS Migration', 'Cloud Operations', 'Modernization'],
      slug: 'first-devops-engineer-lessons',
      category: 'Cloud Migration'
    },
    {
      title: 'Repeatable CI/CD for PHP Applications with GitLab and AWS',
      excerpt: 'Repository administration, GitLab Runners, access controls, backups, and repeatable delivery workflows using Jenkins, GitLab CI/CD, and GitHub Actions.',
      tags: ['GitLab', 'Jenkins', 'CI/CD', 'Git'],
      slug: 'php-cicd-gitlab-aws',
      category: 'DevOps Engineering'
    },
    {
      title: 'Choosing the Right Storage Pattern: EFS, Redis, and S3',
      excerpt: 'A comparison of lightweight EC2/LEMP hosting, Docker Compose, and Kubernetes based on application complexity and operational needs.',
      tags: ['AWS Architecture', 'Docker', 'Kubernetes'],
      slug: 'aws-efs-latency-solutions',
      category: 'Architecture'
    },
    {
      title: 'Designing SSL Certificate Expiry Monitoring with AWS Lambda and SNS',
      excerpt: 'EC2 right-sizing from utilization data, Reserved Instances for stable workloads, suitable Windows-to-Linux migrations, and responsible AWS credit usage.',
      tags: ['AWS Cost', 'EC2', 'Linux', 'Optimization'],
      slug: 'ssl-certificate-monitoring',
      category: 'Cloud Operations'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Engineering Notes & Field Guides</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-500 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Practical notes from cloud migrations, delivery automation, workload architecture, and operating AWS infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 hover:text-blue-600 transition-colors">
                  {post.title}
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium"
                >
                  Read Article
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}