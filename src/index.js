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
          <title>آموزشگاه زبان ممتاز</title>
          <meta name="description" content="آموزش تخصصی زبان انگلیسی" />
          {/* <meta name="theme-color" content="#008f68" /> */}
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