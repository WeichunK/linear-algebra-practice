'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getLabById } from '@/data/labs';

export default function LabPage() {
    const params = useParams();
    const labId = params.labId as string;
    const lab = getLabById(labId);

    const [code, setCode] = useState(lab?.starterCode || '');
    const [hint, setHint] = useState('');
    const [feedback, setFeedback] = useState<{ feedback: string; score: number } | null>(null);
    const [isLoadingHint, setIsLoadingHint] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!lab) {
        return <div className="container section">實驗未找到</div>;
    }

    const handleGetHint = async () => {
        setIsLoadingHint(true);
        try {
            const response = await fetch('/api/ai/hint', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ labId, code, question: lab.instructions }),
            });
            const data = await response.json();
            setHint(data.hint);
        } catch (error) {
            console.error('獲取提示失敗:', error);
            setHint('抱歉，無法獲取提示。');
        } finally {
            setIsLoadingHint(false);
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const response = await fetch('/api/labs/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    labId,
                    code,
                    userId: 'demo-user', // TODO: 實際用戶認證
                }),
            });
            const data = await response.json();
            setFeedback({ feedback: data.feedback, score: data.score });
        } catch (error) {
            console.error('提交失敗:', error);
            setFeedback({ feedback: '提交失敗，請稍後再試。', score: 0 });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container section">
            <Link href="/labs" style={{
                color: 'var(--color-accent-blue)',
                textDecoration: 'none',
                fontSize: 'var(--text-sm)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                marginBottom: 'var(--spacing-lg)'
            }}>
                ← 返回實驗列表
            </Link>

            <div className="mb-xl">
                <h1>{lab.title}</h1>
                <p style={{
                    fontSize: 'var(--text-lg)',
                    color: 'var(--color-text-secondary)',
                    marginTop: 'var(--spacing-md)'
                }}>
                    {lab.description}
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: 'var(--spacing-xl)'
            }}>
                {/* 左側：說明 */}
                <div>
                    <div className="card mb-lg">
                        <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--spacing-md)' }}>
                            🎯 學習目標
                        </h2>
                        <ul style={{ marginLeft: 'var(--spacing-lg)' }}>
                            {lab.objectives.map((obj, i) => (
                                <li key={i} style={{
                                    color: 'var(--color-text-secondary)',
                                    marginBottom: 'var(--spacing-sm)'
                                }}>
                                    {obj}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="card mb-lg">
                        <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--spacing-md)' }}>
                            📝 實作步驟
                        </h2>
                        <div style={{
                            color: 'var(--color-text-secondary)',
                            whiteSpace: 'pre-wrap',
                            lineHeight: '1.8'
                        }}>
                            {lab.instructions}
                        </div>
                    </div>

                    {/* AI 提示 */}
                    {hint && (
                        <div className="card" style={{
                            background: 'var(--gradient-matrix)',
                            color: 'var(--color-text-on-gradient)'
                        }}>
                            <h3 style={{ marginBottom: 'var(--spacing-md)' }}>💡 AI 提示</h3>
                            <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>{hint}</div>
                        </div>
                    )}
                </div>

                {/* 右側：代碼編輯器 */}
                <div>
                    <div className="card mb-lg">
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 'var(--spacing-md)'
                        }}>
                            <h2 style={{ fontSize: 'var(--text-xl)', margin: 0 }}>💻 代碼編輯器</h2>
                            <button
                                onClick={handleGetHint}
                                className="btn-secondary"
                                disabled={isLoadingHint}
                                style={{ fontSize: 'var(--text-sm)' }}
                            >
                                {isLoadingHint ? '⏳ 載入中...' : '💡 獲取提示'}
                            </button>
                        </div>

                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="textarea"
                            style={{
                                minHeight: '400px',
                                fontFamily: 'var(--font-mono)',
                                fontSize: 'var(--text-sm)'
                            }}
                        />

                        <div style={{ marginTop: 'var(--spacing-md)' }}>
                            <button
                                onClick={handleSubmit}
                                className="btn-success"
                                disabled={isSubmitting}
                                style={{ width: '100%' }}
                            >
                                {isSubmitting ? '⏳ 提交中...' : '🚀 提交代碼'}
                            </button>
                        </div>
                    </div>

                    {/* 反饋區域 */}
                    {feedback && (
                        <div className="card" style={{
                            background: feedback.score >= 70 ? 'var(--gradient-success)' : 'var(--gradient-secondary)',
                            color: 'var(--color-text-on-gradient)'
                        }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: 'var(--spacing-md)'
                            }}>
                                <h3 style={{ margin: 0 }}>📊 評分結果</h3>
                                <div style={{ fontSize: 'var(--text-3xl)', fontWeight: '700' }}>
                                    {feedback.score}分
                                </div>
                            </div>
                            <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
                                {feedback.feedback}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
