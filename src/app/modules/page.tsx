import { curriculum } from '@/data/curriculum';
import ModuleCard from '@/components/ModuleCard';

const moduleIcons = ['🔢', '📐', '📊', '⚡', '🎯'];

export default function ModulesPage() {
    return (
        <div className="container section">
            <div className="text-center mb-xl">
                <h1>課程模組</h1>
                <p style={{
                    fontSize: 'var(--text-lg)',
                    color: 'var(--color-text-secondary)',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    5 個模組，15 週完整課程，涵蓋 CS 所需的線性代數核心知識
                </p>
            </div>

            <div className="grid grid-2">
                {curriculum.map((module, index) => (
                    <ModuleCard
                        key={module.id}
                        id={module.id}
                        title={module.title}
                        description={module.description}
                        weekCount={module.weeks.length}
                        labCount={module.labIds.length}
                        progress={0}
                        icon={moduleIcons[index]}
                    />
                ))}
            </div>
        </div>
    );
}
