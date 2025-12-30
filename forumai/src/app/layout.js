import './globals.css'
import Navbar from './components/Navbar'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'PlotForge | Collaborative Storytelling with Foru.ms',
  description: 'A hackathon project combining Foru.ms headless backend with v0 generative frontend. Create amazing stories together!',
  keywords: 'forums, hackathon, v0, storytelling, collaborative writing',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>📖</text></svg>" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              style: {
                background: '#10b981',
              },
            },
            error: {
              duration: 4000,
              style: {
                background: '#ef4444',
              },
            },
          }}
        />
        <footer className="bg-gray-900 text-white py-12 mt-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0">
                <h3 className="text-2xl font-bold mb-2">📖 PlotForge</h3>
                <p className="text-gray-400">A Foru.ms + v0 Hackathon Project</p>
              </div>
              
              <div className="text-center md:text-right">
                <div className="flex gap-6 justify-center md:justify-end mb-4">
                  <span className="px-3 py-1 bg-purple-600 rounded-full text-sm">🎨 v0 Frontend</span>
                  <span className="px-3 py-1 bg-blue-600 rounded-full text-sm">⚡ Foru.ms Backend</span>
                  <span className="px-3 py-1 bg-green-600 rounded-full text-sm">🚀 Next.js 15</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Built for the "Bring Your Own Head" track • Submitting to Devpost
                </p>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
              <p>This project demonstrates creative misuse of Foru.ms API as a storytelling backend.</p>
              <p className="mt-2">Threads → Stories • Posts → Chapters • Users → Authors</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}