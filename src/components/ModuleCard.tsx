'use client';

import Link from 'next/link';

interface ModuleCardProps {
    id: string;
    title: string;
    description: string;
    weekCount: number;
    labCount: number;
    progress: number; // 0-100
    icon: string;
}

export default function ModuleCard({
    id,
    title,
    description,
    weekCount,
    labCount,
    progress,
    icon
}: ModuleCardProps) {
    const circumference = 2 * Math.PI * 40;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <Link href={`/modules/${id}`} style={{ textDecoration: 'none' }}>
            <div className="card animate-fade-in" style={{
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer'
            }}>
                {/* 進度環 */}
                <div style={{
                    position: 'absolute',
                    top: 'var(--spacing-lg)',
                    right: 'var(--spacing-lg)',
                    width: '90px',
                    height: '90px'
                }}>
                    <svg width="90" height="90" style={{ transform: 'rotate(-90deg)' }}>
                        {/* 背景圓 */}
                        <circle
                            cx="45"
                            cy="45"
                            r="40"
                            fill="none"
                            stroke="var(--color-bg-tertiary)"
                            strokeWidth="6"
                        />
                        {/* 進度圓 */}
                        <circle
                            cx="45"
                            cy="45"
                            r="40"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="6"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#667eea" />
                                <stop offset="100%" stopColor="#764ba2" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        fontSize: 'var(--text-lg)',
                        fontWeight: '700',
                        color: 'var(--color-text-primary)'
                    }}>
                        {progress}%
                    </div>
                </div>

                {/* 模組圖標 */}
                <div style={{
                    fontSize: 'var(--text-5xl)',
                    marginBottom: 'var(--spacing-md)'
                }}>
                    {icon}
                </div>

                {/* 標題 */}
                <h3 className="card-title" style={{ marginBottom: 'var(--spacing-sm)', marginRight: '100px' }}>
                    {title}
                </h3>

                {/* 描述 */}
                <p className="card-description" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    {description}
                </p>

                {/* 元數據 */}
                <div style={{
                    display: 'flex',
                    gap: 'var(--spacing-lg)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-tertiary)'
                }}>
                    <span>📚 {weekCount} 週</span>
                    <span>🧪 {labCount} 實驗</span>
                </div>

                {/* 漸層底部邊框 */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'var(--gradient-primary)',
                    opacity: 0,
                    transition: 'opacity var(--transition-base)'
                }} className="card-border" />
            </div>

            <style jsx>{`
        .card:hover .card-border {
          opacity: 1;
        }
      `}</style>
        </Link>
    );
}
