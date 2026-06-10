import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import store from './redux/store'
import './index.css'
import App from './App'
import { UserProvider } from './UserContext'
import ErrorBoundary from './components/ErrorBoundary'
import { Helmet } from 'react-helmet'

ReactDOM.render(
  <React.StrictMode>
    <Provider store={store}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
        />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/3.5.2/animate.min.css" />
      </head>
      <Helmet>
          <title>Momtaz Language Academy | International Language Institute</title>
          <meta name="description" content="Momtaz Language Academy is a modern, licensed international language institute offering English, German, French, and Spanish courses for students of all levels. Join our global community today." />
          <meta name="keywords" content="language academy, international language school, English courses, German courses, French courses, Spanish courses, language institute, online language classes, certified language teachers" />
          <meta name="author" content="Momtaz Language Academy" />
          <meta name="robots" content="index, follow, max-image-preview:large" />
          <meta property="og:title" content="Momtaz Language Academy | International Language Institute" />
          <meta property="og:description" content="Modern language education for global citizens. English, German, French, and Spanish courses with certified instructors." />
          <meta property="og:type" content="website" />
          <meta property="og:locale" content="en_DE" />
          <meta property="og:site_name" content="Momtaz Language Academy" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Momtaz Language Academy | International Language Institute" />
          <meta name="twitter:description" content="Modern language education for global citizens. English, German, French, and Spanish courses with certified instructors." />
          <link rel="canonical" href="https://www.momtaz-academy.de" />
          <meta name="language" content="English" />
          <meta name="revisit-after" content="7 days" />
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LanguageSchool",
              "name": "Momtaz Language Academy",
              "description": "Modern international language institute offering English, German, French, and Spanish courses for students worldwide.",
              "url": "https://www.momtaz-academy.de",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Berlin",
                "addressRegion": "Berlin",
                "addressCountry": "DE"
              },
              "areaServed": {
                "@type": "Country",
                "name": "Germany"
              },
              "availableLanguage": ["English", "German", "French", "Spanish"],
              "offers": {
                "@type": "Offer",
                "category": "Language Education"
              }
            })}
          </script>
      </Helmet>
      <UserProvider>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </UserProvider>
    </Provider>
  </React.StrictMode>,
  document.getElementById("root")
)
