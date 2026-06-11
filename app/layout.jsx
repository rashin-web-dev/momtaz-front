
import './globals.css'
import Providers from '../src/components/Providers'

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className="font-ParagraphStandard-R-Roboto bg-[#f8fafc]">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}