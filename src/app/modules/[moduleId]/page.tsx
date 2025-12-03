import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getModuleById } from '@/data/curriculum';
import { getLabsByModuleId } from '@/data/labs';

export default function ModulePage({ params }: { params: { moduleId: string } }) {
    const module = getModuleById(params.moduleId);
    const labs = getLabsByModuleId(params.moduleId);

    if (!module) {
        notFound();
    }

    return (
        <div className="container section">
            <div className="mb-xl">
                <Link href="/modules" style={{
                    color: 'var(--color-accent-blue)',
                    textDecoration: 'none',
                    fontSize: 'var(--text-sm)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)',
                    marginBottom: 'var(--spacing-lg)'
                }}>
                    ← 返回模組列表
                </Link>

                <h1>{module.title}</h1>
                <p style={{
                    fontSize: 'var(--text-lg)',
                    color: 'var(--color-text-secondary)',
                    marginTop: 'var(--spacing-md)'
                }}>
                    {module.description}
                </p>
            </div>

            {/* 週次課程 */}
            <div style={{ marginBottom: 'var(--spacing-3xl)' }}>
                <h2 style={{ marginBottom: 'var(--spacing-xl)' }}>📚 週次課程</h2>
                <div className="grid grid-2">
                    {module.weeks.map((week) => (
                        <Link
                            key={week.id}
                            href={`/modules/${module.id}/week/${week.id}`}
                            style={{ textDecoration: 'none' }}
                        >
                            <div className="card animate-fade-in">
                                <div className="badge mb-md" style={{ marginBottom: 'var(--spacing-md)' }}>
                                    {week.id.toUpperCase()}
                                </div>
                                <h3 className="card-title">{week.title}</h3>
                                <p className="card-description">{week.description}</p>

                                <div style={{ marginTop: 'var(--spacing-md)' }}>
                                    <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                                        重點：
                                    </strong>
                                    <ul style={{
                                        marginTop: 'var(--spacing-sm)',
                                        marginLeft: 'var(--spacing-lg)',
                                        color: 'var(--color-text-tertiary)',
                                        fontSize: 'var(--text-sm)'
                                    }}>
                                        {week.keyPoints.slice(0, 3).map((point, i) => (
                                            <li key={i}>{point}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* 實驗練習 */}
            {labs.length > 0 && (
                <div>
                    <h2 style={{ marginBottom: 'var(--spacing-xl)' }}>🧪 實驗練習</h2>
                    <div className="grid grid-2">
                        {labs.map((lab) => (
                            <Link key={lab.id} href={`/labs/${lab.id}`} style={{ textDecoration: 'none' }}>
                                <div className="card card-gradient animate-fade-in">
                                    <h3 className="card-title" style={{ color: 'var(--color-text-on-gradient)' }}>
                                        {lab.title}
                                    </h3>
                                    <p style={{
                                        color: 'rgba(255, 255, 255, 0.9)',
                                        fontSize: 'var(--text-sm)',
                                        marginBottom: 'var(--spacing-lg)'
                                    }}>
                                        {lab.description}
                                    </p>

                                    <div style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        gap: 'var(--spacing-sm)'
                                    }}>
                                        {lab.objectives.map((obj, i) => (
                                            <span key={i} style={{
                                                background: 'rgba(255, 255, 255, 0.2)',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: 'var(--radius-full)',
                                                fontSize: 'var(--text-xs)',
                                                color: 'var(--color-text-on-gradient)'
                                            }}>
                                                {obj}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
