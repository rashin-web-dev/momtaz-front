'use client'

import './globals.css'
import { Provider } from 'react-redux'
import { UserProvider } from '../src/UserContext'
import { SearchProvider } from '../src/components/SearchContext'
import store from '../src/redux/store'

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className="font-ParagraphStandard-R-Roboto bg-[#f8fafc]">
        <Provider store={store}>
          <UserProvider>
            <SearchProvider>
              {children}
            </SearchProvider>
          </UserProvider>
        </Provider>
      </body>
    </html>
  )
}