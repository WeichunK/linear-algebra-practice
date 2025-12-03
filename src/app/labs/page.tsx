import { labs } from '@/data/labs';
import Link from 'next/link';

export default function LabsPage() {
    return (
        <div className="container section">
            <div className="text-center mb-xl">
                <h1>實驗練習</h1>
                <p style={{
                    fontSize: 'var(--text-lg)',
                    color: 'var(--color-text-secondary)',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    5 個實作練習，從 NumPy 基礎到 SVD 圖像壓縮
                </p>
            </div>

            <div className="grid grid-2">
                {labs.map((lab) => (
                    <Link key={lab.id} href={`/labs/${lab.id}`} style={{ textDecoration: 'none' }}>
                        <div className="card card-gradient animate-fade-in" style={{ height: '100%' }}>
                            <h2 className="card-title" style={{
                                color: 'var(--color-text-on-gradient)',
                                fontSize: 'var(--text-xl)'
                            }}>
                                {lab.title}
                            </h2>
                            <p style={{
                                color: 'rgba(255, 255, 255, 0.9)',
                                marginBottom: 'var(--spacing-lg)'
                            }}>
                                {lab.description}
                            </p>

                            <div style={{ marginTop: 'auto' }}>
                                <strong style={{
                                    color: 'var(--color-text-on-gradient)',
                                    fontSize: 'var(--text-sm)',
                                    marginBottom: 'var(--spacing-sm)',
                                    display: 'block'
                                }}>
                                    學習目標：
                                </strong>
                                <ul style={{
                                    marginLeft: 'var(--spacing-lg)',
                                    color: 'rgba(255, 255, 255, 0.85)',
                                    fontSize: 'var(--text-sm)'
                                }}>
                                    {lab.objectives.map((obj, i) => (
                                        <li key={i}>{obj}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
