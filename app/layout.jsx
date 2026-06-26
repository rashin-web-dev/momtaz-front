
import './globals.css'
import Providers from '../src/components/Providers'

export const metadata = {
  title: {
    template: '%s | Rashin Web Dev',
    default: 'Momtaz Language Academy | Rashin Web Dev',
  },
  description: 'Built by Rashin Web Dev - Full-Stack Product & MVP Development. A modern educational platform for language learning with course management, teacher profiles, and video content.',
  openGraph: {
    title: 'Momtaz Language Academy | Rashin Web Dev',
    description: 'Modern educational platform built with Next.js. Full-Stack Product & MVP Development by Rashin Web Dev.',
    url: 'https://www.momtaz-academy.ir',
    type: 'website',
  },
  keywords: 'education, language learning, Next.js, React, full-stack, MVP development, Rashin Web Dev',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className="font-ParagraphStandard-R-Roboto bg-[#f8fafc]">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}