import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Navbar } from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://prasadnarkhede.netlify.app'),
  title: 'Prasad Narkhede | Cloud & DevOps Engineer',
  description: 'Cloud & DevOps Engineer based in Pune, India, focused on AWS infrastructure, cloud migration, CI/CD automation, Docker, Kubernetes, Terraform, and production monitoring.',
  keywords: ['Cloud Engineer', 'DevOps Engineer', 'AWS', 'EC2', 'VPC', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitLab CI/CD', 'Prometheus', 'Grafana'],
  authors: [{ name: 'Prasad Narkhede' }],
  openGraph: {
    title: 'Prasad Narkhede | Cloud & DevOps Engineer',
    description: 'Cloud infrastructure, automation, and platform engineering with AWS, Docker, Kubernetes, and Terraform.',
    url: 'https://prasadnarkhede.netlify.app',
    siteName: 'Prasad Narkhede Portfolio',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Prasad Narkhede | Cloud & DevOps Engineer',
    description: 'AWS infrastructure, cloud migration, CI/CD automation, and DevOps engineering.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}