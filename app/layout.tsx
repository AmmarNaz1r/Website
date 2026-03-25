import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains-mono'
});

export const metadata: Metadata = {
  title: 'Ammar Nazir | Full-Stack Developer & AI Specialist',
  description: 'Computer Science BSc (1st Class Honours) graduate specializing in AI/ML, full-stack development, and building innovative applications.',
  keywords: ['Full-Stack Developer', 'AI Specialist', 'Machine Learning', 'Web Development', 'Python', 'Java', 'React', 'Node.js'],
  authors: [{ name: 'Ammar Nazir' }],
  creator: 'Ammar Nazir',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Ammar Nazir | Full-Stack Developer & AI Specialist',
    description: 'Computer Science BSc (1st Class Honours) graduate specializing in AI/ML and full-stack development.',
    siteName: 'Ammar Nazir Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ammar Nazir | Full-Stack Developer & AI Specialist',
    description: 'Computer Science BSc (1st Class Honours) graduate specializing in AI/ML and full-stack development.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0d1117',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
