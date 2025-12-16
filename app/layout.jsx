import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import StyledComponentsRegistry from "../lib/registry"
import "./globals.css"

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" })

export const metadata = {
  title: "Система Мониторинга Ёкаев - Yokai Monitoring System",
  description: "Система обнаружения и захвата ёкаев в реальном времени для Токио",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/ghost-favicon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/ghost-favicon.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/ghost-favicon.svg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/ghost-favicon.svg",
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} font-sans antialiased`}>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}






