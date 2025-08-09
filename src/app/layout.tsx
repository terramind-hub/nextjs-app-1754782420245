import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import CartProvider from '@/components/CartProvider'
import AuthProvider from '@/components/AuthProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ECommerce Store',
  description: 'A modern ecommerce application with product catalog, shopping cart, and admin dashboard',
  keywords: ['ecommerce', 'shopping', 'products', 'online store'],
  authors: [{ name: 'Terramind' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen bg-background">
              <header className="border-b">
                <div className="container mx-auto px-4 py-4">
                  <nav className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">ECommerce Store</h1>
                    <div className="flex items-center space-x-4">
                      <a href="/" className="hover:text-primary">Home</a>
                      <a href="/cart" className="hover:text-primary">Cart</a>
                      <a href="/admin" className="hover:text-primary">Admin</a>
                    </div>
                  </nav>
                </div>
              </header>
              <main className="container mx-auto px-4 py-8">
                {children}
              </main>
              <footer className="border-t mt-auto">
                <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
                  Built with Terramind
                </div>
              </footer>
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}