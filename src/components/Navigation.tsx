'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50" style={{
            background: 'var(--glass-bg)',
            backdropFilter: 'var(--glass-blur)',
            borderBottom: '1px solid var(--glass-border)',
            boxShadow: 'var(--shadow-md)'
        }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: '70px'
                }}>
                    {/* Logo */}
                    <Link href="/" style={{
                        fontSize: 'var(--text-xl)',
                        fontWeight: '700',
                        background: 'var(--gradient-primary)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        textDecoration: 'none'
                    }}>
                        📐 線性代數練習
                    </Link>

                    {/* Desktop Navigation */}
                    <div style={{
                        display: 'flex',
                        gap: 'var(--spacing-xl)',
                        alignItems: 'center'
                    }} className="desktop-nav">
                        <Link href="/" className="nav-link">首頁</Link>
                        <Link href="/modules" className="nav-link">課程模組</Link>
                        <Link href="/labs" className="nav-link">實驗練習</Link>
                        <Link href="/progress" className="nav-link">學習進度</Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="mobile-menu-btn"
                        style={{
                            display: 'none',
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text-primary)',
                            fontSize: 'var(--text-2xl)',
                            cursor: 'pointer'
                        }}
                    >
                        {mobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="mobile-menu" style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--spacing-md)',
                        paddingBottom: 'var(--spacing-lg)'
                    }}>
                        <Link href="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            首頁
                        </Link>
                        <Link href="/modules" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            課程模組
                        </Link>
                        <Link href="/labs" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            實驗練習
                        </Link>
                        <Link href="/progress" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            學習進度
                        </Link>
                    </div>
                )}
            </div>

            <style jsx>{`
        .nav-link {
          color: var(--color-text-secondary);
          text-decoration: none;
          font-weight: 500;
          transition: color var(--transition-fast);
          position: relative;
        }

        .nav-link:hover {
          color: var(--color-text-primary);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gradient-primary);
          transition: width var(--transition-base);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-menu-btn {
            display: block !important;
          }
        }

        @media (min-width: 769px) {
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>
        </nav>
    );
}
