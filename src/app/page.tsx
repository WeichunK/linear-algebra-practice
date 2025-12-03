import { curriculum } from '@/data/curriculum';
import ModuleCard from '@/components/ModuleCard';

const moduleIcons = ['🔢', '📐', '📊', '⚡', '🎯'];

export default function Home() {
    return (
        <div className="container section">
            {/* Hero Section */}
            <div className="text-center mb-xl" style={{ marginBottom: 'var(--spacing-3xl)' }}>
                <h1 style={{
                    fontSize: 'var(--text-5xl)',
                    marginBottom: 'var(--spacing-md)',
                    lineHeight: '1.1'
                }}>
                    線性代數練習平台
                </h1>
                <p style={{
                    fontSize: 'var(--text-xl)',
                    color: 'var(--color-text-secondary)',
                    maxWidth: '700px',
                    margin: '0 auto',
                    lineHeight: '1.6'
                }}>
                    專為 <strong style={{ color: 'var(--color-accent-cyan)' }}>Computer Science</strong> 學生設計<br />
                    結合理論學習、實作練習與 AI 輔助的完整學習體驗
                </p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-3 mb-xl" style={{ marginBottom: 'var(--spacing-3xl)' }}>
                <div className="card text-center">
                    <div style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: '700',
                        background: 'var(--gradient-primary)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        marginBottom: 'var(--spacing-sm)'
                    }}>
                        15
                    </div>
                    <div style={{ color: 'var(--color-text-secondary)' }}>週次課程</div>
                </div>

                <div className="card text-center">
                    <div style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: '700',
                        background: 'var(--gradient-matrix)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        marginBottom: 'var(--spacing-sm)'
                    }}>
                        5
                    </div>
                    <div style={{ color: 'var(--color-text-secondary)' }}>實作練習</div>
                </div>

                <div className="card text-center">
                    <div style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: '700',
                        background: 'var(--gradient-success)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        marginBottom: 'var(--spacing-sm)'
                    }}>
                        🤖
                    </div>
                    <div style={{ color: 'var(--color-text-secondary)' }}>AI 輔助學習</div>
                </div>
            </div>

            {/* Module Cards */}
            <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
                <h2 style={{
                    fontSize: 'var(--text-3xl)',
                    marginBottom: 'var(--spacing-xl)',
                    textAlign: 'center'
                }}>
                    課程模組
                </h2>

                <div className="grid grid-2">
                    {curriculum.map((module, index) => (
                        <ModuleCard
                            key={module.id}
                            id={module.id}
                            title={module.title}
                            description={module.description}
                            weekCount={module.weeks.length}
                            labCount={module.labIds.length}
                            progress={0} // TODO: 從資料庫讀取實際進度
                            icon={moduleIcons[index]}
                        />
                    ))}
                </div>
            </div>

            {/* Features Section */}
            <div style={{
                marginTop: 'var(--spacing-3xl)',
                padding: 'var(--spacing-2xl)',
                background: 'var(--glass-bg)',
                backdropFilter: 'var(--glass-blur)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-xl)'
            }}>
                <h3 style={{
                    fontSize: 'var(--text-2xl)',
                    marginBottom: 'var(--spacing-xl)',
                    textAlign: 'center'
                }}>
                    ✨ 平台特色
                </h3>

                <div className="grid grid-3">
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 'var(--text-4xl)', marginBottom: 'var(--spacing-md)' }}>
                            📚
                        </div>
                        <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--spacing-sm)' }}>
                            深入理論
                        </h4>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-tertiary)' }}>
                            從幾何直覺到實際應用，涵蓋 CS 所需的核心概念
                        </p>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 'var(--text-4xl)', marginBottom: 'var(--spacing-md)' }}>
                            💻
                        </div>
                        <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--spacing-sm)' }}>
                            實作導向
                        </h4>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-tertiary)' }}>
                            NumPy 實戰練習，從 PageRank 到 SVD 圖像壓縮
                        </p>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 'var(--text-4xl)', marginBottom: 'var(--spacing-md)' }}>
                            🤖
                        </div>
                        <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--spacing-sm)' }}>
                            AI 協助
                        </h4>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-tertiary)' }}>
                            即時解答疑惑、代碼審查與個性化學習建議
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
