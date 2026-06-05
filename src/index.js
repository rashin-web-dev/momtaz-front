import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'tw-elements-react/dist/css/tw-elements-react.min.css';
import { UserProvider } from './UserContext';
import ErrorBoundary from './components/ErrorBoundary';
import { Helmet } from 'react-helmet';

if (process.env.REACT_APP_STAGE === "test")
  console.log = () => { };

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
          <title>آموزشگاه زبان ممتاز اهواز | مدیریت صادق حسین‌پور | بهترین آموزشگاه زبان انگلیسی در اهواز</title>
          <meta name="description" content="آموزشگاه زبان ممتاز اهواز با مدیریت صادق حسین‌پور، بهترین مرکز آموزش زبان انگلیسی در اهواز با مجوز رسمی آموزش و پرورش. دوره‌های تخصصی زبان انگلیسی در دو شعبه کیانشهر و کمپلو اهواز با اساتید مجرب و روش‌های نوین آموزشی." />
          <meta name="keywords" content="آموزشگاه زبان اهواز, آموزشگاه زبان ممتاز اهواز, صادق حسین‌پور, بهترین آموزشگاه زبان اهواز, آموزش زبان انگلیسی اهواز, آموزشگاه زبان کیانشهر اهواز, آموزشگاه زبان کمپلو اهواز, دوره های زبان انگلیسی اهواز, کلاس زبان اهواز" />
          <meta name="author" content="صادق حسین‌پور - آموزشگاه زبان ممتاز اهواز" />
          <meta name="robots" content="index, follow, max-image-preview:large" />
          <meta name="geo.region" content="IR-KHZ" />
          <meta name="geo.placename" content="Ahvaz" />
          <meta name="geo.position" content="31.3183;48.6706" />
          <meta name="ICBM" content="31.3183, 48.6706" />
          <meta property="og:title" content="آموزشگاه زبان ممتاز اهواز | مدیریت صادق حسین‌پور | بهترین آموزشگاه زبان انگلیسی در اهواز" />
          <meta property="og:description" content="آموزشگاه زبان ممتاز اهواز با مدیریت صادق حسین‌پور، بهترین مرکز آموزش زبان انگلیسی در اهواز با مجوز رسمی آموزش و پرورش. دوره‌های تخصصی زبان انگلیسی در دو شعبه کیانشهر و کمپلو اهواز با اساتید مجرب و روش‌های نوین آموزشی." />
          <meta property="og:type" content="website" />
          <meta property="og:locale" content="fa_IR" />
          <meta property="og:site_name" content="آموزشگاه زبان ممتاز اهواز" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="آموزشگاه زبان ممتاز اهواز | مدیریت صادق حسین‌پور | بهترین آموزشگاه زبان انگلیسی در اهواز" />
          <meta name="twitter:description" content="آموزشگاه زبان ممتاز اهواز با مدیریت صادق حسین‌پور، بهترین مرکز آموزش زبان انگلیسی در اهواز با مجوز رسمی آموزش و پرورش. دوره‌های تخصصی زبان انگلیسی در دو شعبه کیانشهر و کمپلو اهواز با اساتید مجرب و روش‌های نوین آموزشی." />
          <link rel="canonical" href="https://www.momtaz-academy.ir" />
          <meta name="language" content="Persian" />
          <meta name="revisit-after" content="7 days" />
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LanguageSchool",
              "name": "آموزشگاه زبان ممتاز اهواز",
              "description": "آموزشگاه زبان ممتاز اهواز با مدیریت صادق حسین‌پور، بهترین مرکز آموزش زبان انگلیسی در اهواز با مجوز رسمی آموزش و پرورش",
              "url": "https://www.momtaz-academy.ir",
              "founder": {
                "@type": "Person",
                "name": "صادق حسین‌پور",
                "jobTitle": "مدیرعامل و مؤسس آموزشگاه زبان ممتاز",
                "description": "متولد ۱۳۶۸، فارغ‌التحصیل کارشناسی مهندسی بهره‌برداری نفت از دانشگاه امیدیه و کارشناسی ارشد آموزش زبان از دانشگاه اصفهان"
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "اهواز",
                "addressRegion": "خوزستان",
                "addressCountry": "IR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "31.3183",
                "longitude": "48.6706"
              },
              "branch": [
                {
                  "@type": "Place",
                  "name": "شعبه کیانشهر",
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "اهواز",
                    "addressRegion": "خوزستان"
                  }
                },
                {
                  "@type": "Place",
                  "name": "شعبه کمپلو",
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "اهواز",
                    "addressRegion": "خوزستان"
                  }
                }
              ],
              "offers": {
                "@type": "Offer",
                "category": "Language Education"
              },
              "areaServed": {
                "@type": "City",
                "name": "اهواز"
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
);

reportWebVitals();