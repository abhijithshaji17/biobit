import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NCERT Class 12 Biology | Section 7.5 - Drug and Alcohol Abuse',
  description:
    'Interactive digital science museum and learning app based strictly on NCERT Class 12 Biology Chapter 7, Section 7.5 (Drug and Alcohol Abuse). Explore opioids, cannabinoids, cocaine, human body simulators, addiction pathways, and prevention strategies.',
  keywords: [
    'NCERT',
    'Class 12 Biology',
    'Drug and Alcohol Abuse',
    'Human Health and Disease',
    'Opioids',
    'Cannabinoids',
    'Cocaine',
    'Papaver somniferum',
    'Cannabis sativa',
    'Erythroxylum coca',
    'Prevention and Control'
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-[#0B0F19] text-slate-100 min-h-screen selection:bg-emerald-500 selection:text-slate-950`}>
        {children}
      </body>
    </html>
  );
}
