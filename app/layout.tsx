import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/portfolio/theme-provider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ruchithavemula.dev'),
  title: 'Sai Ruchitha Vemula | AI/ML Engineer & Full Stack Developer',
  description:
    'Portfolio of Sai Ruchitha Vemula - AI/ML Engineer, Full Stack Developer, and DevOps Enthusiast. Building intelligent systems and scalable applications.',
  keywords: [
    'Sai Ruchitha Vemula',
    'AI Engineer',
    'ML Engineer',
    'Full Stack Developer',
    'DevOps',
    'Portfolio',
    'Computer Science',
  ],
  authors: [{ name: 'Sai Ruchitha Vemula' }],
  openGraph: {
    title: 'Sai Ruchitha Vemula | AI/ML Engineer & Full Stack Developer',
    description:
      'Portfolio of Sai Ruchitha Vemula - AI/ML Engineer, Full Stack Developer, and DevOps Enthusiast.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sai Ruchitha Vemula | AI/ML Engineer & Full Stack Developer',
    description:
      'Portfolio of Sai Ruchitha Vemula - AI/ML Engineer, Full Stack Developer, and DevOps Enthusiast.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
