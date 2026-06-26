'use client'

import { Provider } from 'react-redux'
import { UserProvider } from '../UserContext'
import { SearchProvider } from '../components/SearchContext'
import store from '../redux/store'

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <UserProvider>
        <SearchProvider>
          {children}
        </SearchProvider>
      </UserProvider>
    </Provider>
  )
}
