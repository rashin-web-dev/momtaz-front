import React from 'react';
import { Helmet } from 'react-helmet';
import PropTypes from 'prop-types';

const SEO = ({
  title,
  description,
  keywords,
  ogImage,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  schema,
  canonicalUrl,
  lang = 'fa',
  geoRegion = 'IR-KHZ',
  geoPlacename = 'Ahvaz',
  geoPosition = '31.3183;48.6706',
  icbm = '31.3183, 48.6706'
}) => {
  const siteTitle = 'آموزشگاه زبان ممتاز اهواز';
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const defaultDescription = 'آموزشگاه زبان ممتاز اهواز با مدیریت صادق حسین‌پور، بهترین مرکز آموزش زبان انگلیسی در اهواز با مجوز رسمی آموزش و پرورش';
  const defaultKeywords = 'آموزشگاه زبان اهواز, آموزشگاه زبان ممتاز اهواز, صادق حسین‌پور, بهترین آموزشگاه زبان اهواز, آموزش زبان انگلیسی اهواز';
  const defaultImage = 'https://www.momtaz-academy.ir/media/logo/light_logo.png';

  return (
    <Helmet
      htmlAttributes={{
        lang,
        dir: 'rtl'
      }}
    >
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      <meta name="author" content="صادق حسین‌پور - آموزشگاه زبان ممتاز اهواز" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      
      {/* Geo Tags */}
      <meta name="geo.region" content={geoRegion} />
      <meta name="geo.placename" content={geoPlacename} />
      <meta name="geo.position" content={geoPosition} />
      <meta name="ICBM" content={icbm} />

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:image" content={ogImage || defaultImage} />
      <meta property="og:locale" content="fa_IR" />
      <meta property="og:site_name" content={siteTitle} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      <meta name="twitter:image" content={ogImage || defaultImage} />

      {/* Schema.org markup */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  ogImage: PropTypes.string,
  ogType: PropTypes.string,
  twitterCard: PropTypes.string,
  schema: PropTypes.object,
  canonicalUrl: PropTypes.string,
  lang: PropTypes.string,
  geoRegion: PropTypes.string,
  geoPlacename: PropTypes.string,
  geoPosition: PropTypes.string,
  icbm: PropTypes.string
};

export default SEO; 