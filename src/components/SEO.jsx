'use client'
import PropTypes from 'prop-types';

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
  const fullTitle = title ? `${title} | آموزشگاه زبان ممتاز اهواز` : 'آموزشگاه زبان ممتاز اهواز';

  return schema && (typeof schema === 'object') ? (
    <script type="application/ld+json">
      {JSON.stringify(schema)}
    </script>
  ) : null;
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

export default SEO