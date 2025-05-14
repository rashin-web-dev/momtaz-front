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
          <title>آموزشگاه زبان ممتاز | آموزش تخصصی زبان انگلیسی در اهواز</title>
          <meta name="description" content="آموزشگاه زبان ممتاز دارای مجوز رسمی زیرنظر آموزش وپرورش با بهره گیری از اساتید مجرب و روش های نوین و کاربردی همراه با ارائه کارنامه معتبر درپایان هر دوره در دو شعبه کیانشهر وکمپلو اهواز مشغول به کار است." />
          <meta name="keywords" content="آموزشگاه زبان ممتاز, آموزش زبان انگلیسی, زبان انگلیسی اهواز, آموزشگاه زبان کیانشهر, آموزشگاه زبان کمپلو, دوره های زبان انگلیسی" />
          <meta name="author" content="آموزشگاه زبان ممتاز" />
          <meta name="robots" content="index, follow" />
          <meta property="og:title" content="آموزشگاه زبان ممتاز | آموزش تخصصی زبان انگلیسی در اهواز" />
          <meta property="og:description" content="آموزشگاه زبان ممتاز دارای مجوز رسمی زیرنظر آموزش وپرورش با بهره گیری از اساتید مجرب و روش های نوین و کاربردی همراه با ارائه کارنامه معتبر درپایان هر دوره در دو شعبه کیانشهر وکمپلو اهواز مشغول به کار است." />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="آموزشگاه زبان ممتاز | آموزش تخصصی زبان انگلیسی در اهواز" />
          <meta name="twitter:description" content="آموزشگاه زبان ممتاز دارای مجوز رسمی زیرنظر آموزش وپرورش با بهره گیری از اساتید مجرب و روش های نوین و کاربردی همراه با ارائه کارنامه معتبر درپایان هر دوره در دو شعبه کیانشهر وکمپلو اهواز مشغول به کار است." />
          <link rel="canonical" href="https://momtaz-language.com" />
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