'use client'
import '../src/index.css'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import store from '../src/redux/store'

export default function MyApp({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Component {...pageProps} />
      </BrowserRouter>
    </Provider>
  )
}