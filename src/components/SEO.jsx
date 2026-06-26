'use client'
import PropTypes from 'prop-types'
import Head from 'next/head'

const SEO = ({
  title,
  description,
  keywords,
  ogImage,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  schema,
  canonicalUrl
}) => {
  const seoTitle = title 
    ? `${title} | Rashin Web Dev` 
    : 'Momtaz Language Academy | Rashin Web Dev'
  
  const seoDescription = description || 'Built by Rashin Web Dev - Full-Stack Product & MVP Development. A modern educational platform for language learning.'

  return (
    <>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        {keywords && <meta name="keywords" content={keywords} />}
        
        {/* Open Graph */}
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:type" content={ogType} />
        {ogImage && <meta property="og:image" content={ogImage} />}
        
        {/* Twitter */}
        <meta name="twitter:card" content={twitterCard} />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        
        {/* Canonical */}
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      </Head>
      
      {schema && (typeof schema === 'object') && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </>
  )
}

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  ogImage: PropTypes.string,
  ogType: PropTypes.string,
  twitterCard: PropTypes.string,
  schema: PropTypes.object,
  canonicalUrl: PropTypes.string
}

SEO.defaultProps = {
  title: undefined,
  description: undefined,
  keywords: 'education, language learning, Next.js, React, full-stack, MVP development',
  ogType: 'website',
  twitterCard: 'summary_large_image'
}

export default SEO