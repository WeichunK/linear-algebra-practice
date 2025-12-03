export interface Week {
    id: string;
    title: string;
    description: string;
    keyPoints: string[];
    applications?: string[];
}

export interface Module {
    id: string;
    title: string;
    description: string;
    weeks: Week[];
    labIds: string[];
}

export const curriculum: Module[] = [
    {
        id: 'module-1',
        title: '模組一：線性方程組與矩陣運算基礎',
        description: '理解 Ax=b 的本質，以及電腦如何透過矩陣分解高效解題',
        weeks: [
            {
                id: 'week-1',
                title: '向量與線性方程組幾何觀點',
                description: '從幾何角度理解線性方程組',
                keyPoints: [
                    '行觀點 (Column Picture) vs. 列觀點 (Row Picture)',
                    '矩陣乘法的四種看法',
                    'Column-Linear Combination 的重要性'
                ],
                applications: ['圖像處理中的線性組合']
            },
            {
                id: 'week-2',
                title: '高斯消去法與矩陣分解',
                description: '學習基礎的線性系統求解方法',
                keyPoints: [
                    'Gaussian Elimination 與 Back-substitution',
                    'LU 分解 (LU Decomposition)',
                    '置換矩陣 (Permutation Matrices)'
                ],
                applications: ['為什麼電腦喜歡用 LU 分解？']
            },
            {
                id: 'week-3',
                title: '矩陣代數與逆矩陣',
                description: '深入理解矩陣運算與性質',
                keyPoints: [
                    '反矩陣 (Inverse) 的存在性與計算',
                    '轉置 (Transpose) 與對稱矩陣',
                    '矩陣運算的演算法複雜度 (Big O)'
                ],
                applications: ['矩陣運算的複雜度分析']
            }
        ],
        labIds: ['lab-1', 'lab-2']
    },
    {
        id: 'module-2',
        title: '模組二：向量空間與子空間',
        description: '理解資料的「維度」與「相依性」',
        weeks: [
            {
                id: 'week-4',
                title: '向量空間與子空間',
                description: '抽象化概念的開始',
                keyPoints: [
                    'Vector Spaces 定義',
                    'Null Space (Ax=0) 與 Column Space (Ax=b)',
                    'Pivot variables 與 Free variables'
                ]
            },
            {
                id: 'week-5',
                title: '線性獨立、基底與維度',
                description: '理解向量空間的結構',
                keyPoints: [
                    'Linear Independence',
                    'Basis 與 Dimension',
                    'Rank-Nullity Theorem'
                ]
            },
            {
                id: 'week-6',
                title: '四個基本子空間',
                description: '線性代數的核心定理',
                keyPoints: [
                    'Column Space, Null Space, Row Space, Left Null Space',
                    '四個空間的正交關係'
                ],
                applications: ['資料壓縮的概念', '網路連通性 (Graphs)']
            }
        ],
        labIds: []
    },
    {
        id: 'module-3',
        title: '模組三：正交性、投影與最小平方法',
        description: '機器學習與電腦圖學的核心基礎',
        weeks: [
            {
                id: 'week-7',
                title: '正交性 (Orthogonality)',
                description: '理解正交的幾何與代數意義',
                keyPoints: [
                    '內積 (Dot Product) 與長度 (Norms)',
                    '正交向量與正交子空間',
                    '正交補空間 (Orthogonal Complements)'
                ]
            },
            {
                id: 'week-8',
                title: '投影與最小平方法',
                description: '當 Ax=b 無解時的最佳近似',
                keyPoints: [
                    '投影矩陣 (Projection Matrices)',
                    '最小平方法 (Least Squares Approximation)',
                    '正規方程 (Normal Equations)'
                ],
                applications: ['線性迴歸 (Linear Regression)', '擬合數據']
            },
            {
                id: 'week-9',
                title: '正交基底與 Gram-Schmidt',
                description: '構造正交基底的方法',
                keyPoints: [
                    'Orthonormal Vectors 與 Orthogonal Matrices (Q)',
                    'Gram-Schmidt 正交化過程',
                    'QR 分解 (QR Decomposition)'
                ],
                applications: ['數值穩定性 (Numerical Stability)']
            },
            {
                id: 'week-10',
                title: '期中考與檢討',
                description: '複習前三個模組的重點',
                keyPoints: ['綜合練習', '常見錯誤分析']
            }
        ],
        labIds: ['lab-3']
    },
    {
        id: 'module-4',
        title: '模組四：特徵值與特徵向量',
        description: '理解矩陣的「動態」行為',
        weeks: [
            {
                id: 'week-11',
                title: '行列式與特徵值導論',
                description: '從行列式到特徵值的概念',
                keyPoints: [
                    '行列式的幾何意義 (體積)',
                    '特徵值 (Eigenvalues) 與特徵向量 (Eigenvectors)',
                    'Ax = λx 的意義'
                ]
            },
            {
                id: 'week-12',
                title: '對角化 (Diagonalization)',
                description: '簡化矩陣運算的強大工具',
                keyPoints: [
                    '矩陣對角化 S Λ S⁻¹',
                    '差分方程 (Difference Equations)',
                    '矩陣冪次 Aᵏ 的計算'
                ],
                applications: ['Google PageRank 演算法', 'Markov Chains']
            }
        ],
        labIds: ['lab-4']
    },
    {
        id: 'module-5',
        title: '模組五：現代線性代數—SVD 與資料科學',
        description: '現代 AI 與 Data Science 最強大的工具',
        weeks: [
            {
                id: 'week-13',
                title: '對稱矩陣與正定矩陣',
                description: '特殊矩陣的美妙性質',
                keyPoints: [
                    '譜定理 (Spectral Theorem)',
                    '正定矩陣 (Positive Definite Matrices)',
                    '二次式 (Quadratic Forms)'
                ],
                applications: ['最佳化問題的 Hessian Matrix']
            },
            {
                id: 'week-14',
                title: '奇異值分解 (SVD)',
                description: '線性代數的終極工具',
                keyPoints: [
                    'SVD: A = U Σ Vᵀ',
                    'SVD 的幾何意義',
                    'SVD 與特徵值的關係'
                ]
            },
            {
                id: 'week-15',
                title: 'SVD 應用—PCA 與圖像壓縮',
                description: '將理論應用於實際問題',
                keyPoints: [
                    '主成分分析 (PCA)',
                    'Low-rank Approximation',
                    'Eckart-Young Theorem'
                ],
                applications: ['降維 (Dimensionality Reduction)', '圖像壓縮', '推薦系統']
            }
        ],
        labIds: ['lab-5']
    }
];

export function getModuleById(moduleId: string): Module | undefined {
    return curriculum.find(m => m.id === moduleId);
}

export function getWeekById(moduleId: string, weekId: string): Week | undefined {
    const module = getModuleById(moduleId);
    return module?.weeks.find(w => w.id === weekId);
}
