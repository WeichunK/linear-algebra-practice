'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getModuleById, getWeekById } from '@/data/curriculum';

export default function WeekPage() {
    const params = useParams();
    const moduleId = params.moduleId as string;
    const weekId = params.weekId as string;

    const module = getModuleById(moduleId);
    const week = getWeekById(moduleId, weekId);

    const [aiExplanation, setAiExplanation] = useState<string>('');
    const [isLoadingAI, setIsLoadingAI] = useState(false);

    if (!module || !week) {
        return <div className="container section">課程內容未找到</div>;
    }

    const handleAskAI = async (topic: string) => {
        setIsLoadingAI(true);
        try {
            const response = await fetch('/api/ai/explain', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic }),
            });
            const data = await response.json();
            setAiExplanation(data.explanation);
        } catch (error) {
            console.error('AI 解釋失敗:', error);
            setAiExplanation('抱歉，AI 解釋暫時無法使用。');
        } finally {
            setIsLoadingAI(false);
        }
    };

    return (
        <div className="container section">
            <Link href={`/modules/${moduleId}`} style={{
                color: 'var(--color-accent-blue)',
                textDecoration: 'none',
                fontSize: 'var(--text-sm)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                marginBottom: 'var(--spacing-lg)'
            }}>
                ← 返回 {module.title}
            </Link>

            <div className="mb-xl">
                <div className="badge mb-md">{weekId.toUpperCase()}</div>
                <h1>{week.title}</h1>
                <p style={{
                    fontSize: 'var(--text-lg)',
                    color: 'var(--color-text-secondary)',
                    marginTop: 'var(--spacing-md)'
                }}>
                    {week.description}
                </p>
            </div>

            {/* 重點內容 */}
            <div className="card mb-xl">
                <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--spacing-lg)' }}>
                    📌 學習重點
                </h2>
                <ul style={{
                    marginLeft: 'var(--spacing-xl)',
                    lineHeight: '2'
                }}>
                    {week.keyPoints.map((point, i) => (
                        <li key={i} style={{
                            color: 'var(--color-text-secondary)',
                            marginBottom: 'var(--spacing-sm)'
                        }}>
                            {point}
                            <button
                                onClick={() => handleAskAI(point)}
                                className="btn-secondary"
                                style={{
                                    marginLeft: 'var(--spacing-md)',
                                    padding: '0.25rem 0.75rem',
                                    fontSize: 'var(--text-xs)'
                                }}
                            >
                                🤖 AI 解釋
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* AI 解釋區域 */}
            {aiExplanation && (
                <div className="card mb-xl" style={{
                    background: 'var(--gradient-matrix)',
                    color: 'var(--color-text-on-gradient)'
                }}>
                    <h3 style={{
                        fontSize: 'var(--text-xl)',
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--color-text-on-gradient)'
                    }}>
                        🤖 AI 解釋
                    </h3>
                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
                        {aiExplanation}
                    </div>
                </div>
            )}

            {isLoadingAI && (
                <div className="card mb-xl text-center">
                    <div className="animate-pulse">🤖 AI 正在思考中...</div>
                </div>
            )}

            {/* 應用領域 */}
            {week.applications && week.applications.length > 0 && (
                <div className="card">
                    <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--spacing-lg)' }}>
                        💡 CS 應用
                    </h2>
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 'var(--spacing-md)'
                    }}>
                        {week.applications.map((app, i) => (
                            <div key={i} style={{
                                background: 'var(--gradient-success)',
                                color: 'var(--color-text-on-gradient)',
                                padding: 'var(--spacing-md) var(--spacing-lg)',
                                borderRadius: 'var(--radius-lg)',
                                fontSize: 'var(--text-sm)',
                                fontWeight: '500'
                            }}>
                                {app}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
