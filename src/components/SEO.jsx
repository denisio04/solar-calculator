import { Helmet } from 'react-helmet-async'
import PropTypes from 'prop-types'
import { useContext } from 'react' 
import { SolarContext } from '../context/SolarContext' 

function SEO({ title, description, canonicalUrl, ogImage, pageType = 'website' }) {
    const { language } = useContext(SolarContext);

    const siteUrl = 'https://denisio04.github.io/solar-calculator/' 

    const fullUrl = canonicalUrl 
    ? `${siteUrl}${canonicalUrl.replace(/^\//, '')}` 
    : siteUrl;

    const image = ogImage 
        ? (ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage.replace(/^\//, '')}`)
        : `${siteUrl}solar-preview.png`;

    return (
        <Helmet>
            <html lang={language} />

            <title>{title}</title>
            <meta name="description" content={description} />

            <link rel="canonical" href={fullUrl} />

            <meta property="og:type" content={pageType} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:site_name" content="Calculadora Solar Pro" />
            <meta property="og:locale" content={language === 'es' ? 'es_ES' : 'en_US'} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    )
}

SEO.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    canonicalUrl: PropTypes.string,
    ogImage: PropTypes.string,
    pageType: PropTypes.string,
}

export default SEO