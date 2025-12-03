import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans',
    display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-mono',
    display: 'swap',
})

export const metadata: Metadata = {
    title: '線性代數練習 - CS 導向學習平台',
    description: '專為 Computer Science 學生設計的線性代數學習應用，結合理論、實作與 AI 輔助',
    keywords: ['線性代數', '機器學習', 'NumPy', 'SVD', 'PageRank', 'Linear Algebra', 'Computer Science'],
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="zh-TW" className={`${inter.variable} ${jetbrainsMono.variable}`}>
            <body>
                <Navigation />
                <main className="min-h-screen pt-20">
                    {children}
                </main>
            </body>
        </html>
    )
}
