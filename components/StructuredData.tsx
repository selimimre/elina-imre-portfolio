export default function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': 'https://www.elinaimre.com/#person',
        name: 'Elina Imre',
        alternateName: 'Elina Taranenko',
        jobTitle: 'Senior Graphic Designer',
        description:
          'Senior graphic designer specialising in brand identity, print, and digital design for the international travel and hospitality industry. Native fluency in English, Turkish, Russian, and Ukrainian.',
        url: 'https://www.elinaimre.com',
        email: 'elinaimreart@outlook.com',
        sameAs: [
          'https://www.linkedin.com/in/elinataranenko/',
          'https://www.instagram.com/elinaimre',
        ],
        knowsLanguage: ['English', 'Turkish', 'Russian', 'Ukrainian'],
        hasOccupation: {
          '@type': 'Occupation',
          name: 'Graphic Designer',
          occupationLocation: { '@type': 'Country', name: 'International' },
          skills: [
            'Brand Identity',
            'Print Design',
            'Digital Marketing',
            'Social Media Design',
            'Logo Design',
            'Visual Identity Systems',
            'Hospitality Design',
          ],
        },
        knowsAbout: [
          'Graphic Design',
          'Brand Identity',
          'Visual Identity',
          'Hospitality Industry',
          'Travel Industry',
          'Multilingual Content Creation',
          'Print Production',
          'Digital Marketing',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://www.elinaimre.com/#service',
        name: 'Elina Imre — Graphic Design',
        description:
          'Freelance graphic design services specialising in brand identity, print, digital marketing, and social media for the hospitality and travel industry. Available for part-time projects and freelance contracts.',
        url: 'https://www.elinaimre.com',
        founder: { '@id': 'https://www.elinaimre.com/#person' },
        serviceType: [
          'Brand Identity Design',
          'Logo Design',
          'Print Design',
          'Digital Campaign Design',
          'Social Media Design',
          'Multilingual Content Creation',
        ],
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Turkish', 'Russian', 'Ukrainian'],
        knowsAbout: ['Hospitality Industry', 'Travel Industry', 'Hotel Branding'],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.elinaimre.com/#website',
        url: 'https://www.elinaimre.com',
        name: 'Elina Imre',
        description: 'Portfolio of Elina Imre, senior graphic designer',
        publisher: { '@id': 'https://www.elinaimre.com/#person' },
        inLanguage: ['en', 'tr', 'ru', 'uk'],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
