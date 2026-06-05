import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Navkar Clinic Indore | Trusted Surgical & Gynecological Care',
  description:
    'Navkar Clinic in Indore offers expert surgical and gynecological care by Dr. Rajiv Jain and Dr. Priyanka Jain. 5-star rated with 92+ reviews. Book your appointment today.',
  keywords: [
    'Navkar Clinic',
    'clinic in Indore',
    'surgeon Indore',
    'gynecologist Indore',
    'Dr. Rajiv Jain',
    'Dr. Priyanka Jain',
    'healthcare Indore',
    'surgery Indore',
    'women health Indore',
  ],
  authors: [{ name: 'Navkar Clinic' }],
  generator: 'v0.app',
  openGraph: {
    title: 'Navkar Clinic Indore | Trusted Surgical & Gynecological Care',
    description:
      'Expert medical consultation, surgical care, and compassionate treatment for you and your family. 5-star rated with 92+ reviews.',
    url: 'https://navkarclinic.in',
    siteName: 'Navkar Clinic',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Navkar Clinic Indore | Trusted Surgical & Gynecological Care',
    description:
      'Expert medical consultation, surgical care, and compassionate treatment for you and your family.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport = {
  themeColor: '#2563EB',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'MedicalClinic',
              name: 'Navkar Clinic',
              description:
                'Trusted surgical and gynecological care in Indore',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '75, Agrawal Nagar, Old Agarwal Nagar',
                addressLocality: 'Indore',
                addressRegion: 'Madhya Pradesh',
                postalCode: '452001',
                addressCountry: 'IN',
              },
              telephone: '+91-7314934917',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '5.0',
                reviewCount: '92',
              },
              medicalSpecialty: ['Surgery', 'Gynecology'],
              employee: [
                {
                  '@type': 'Physician',
                  name: 'Dr. Rajiv Jain',
                  medicalSpecialty: 'Surgery',
                },
                {
                  '@type': 'Physician',
                  name: 'Dr. Priyanka Jain',
                  medicalSpecialty: 'Gynecology',
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
