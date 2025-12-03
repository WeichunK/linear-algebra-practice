export interface Lab {
    id: string;
    title: string;
    moduleId: string;
    description: string;
    objectives: string[];
    starterCode: string;
    instructions: string;
    expectedBehavior: string;
    hints: string[];
}

export const labs: Lab[] = [
    {
        id: 'lab-1',
        title: 'Lab 1: NumPy 暖身 - 矩陣操作與效能',
        moduleId: 'module-1',
        description: '學習 NumPy 的基本矩陣操作、廣播機制，並比較向量化與迴圈的效能差異',
        objectives: [
            '熟悉 NumPy 陣列的創建與索引',
            '理解廣播機制 (Broadcasting)',
            '比較 For loop vs Vectorization 的效能'
        ],
        starterCode: `import numpy as np
import time

# TODO 1: 創建一個 5x5 的隨機矩陣
matrix_a = None

# TODO 2: 創建一個 5x5 的單位矩陣
identity = None

# TODO 3: 計算矩陣乘法 matrix_a @ identity
result = None

# TODO 4: 使用迴圈計算兩個 1000x1000 矩陣的元素相加
def add_with_loop(a, b):
    # 你的代碼
    pass

# TODO 5: 使用向量化計算相同的操作
def add_vectorized(a, b):
    # 你的代碼
    pass

# 效能測試
if __name__ == "__main__":
    a = np.random.rand(1000, 1000)
    b = np.random.rand(1000, 1000)
    
    # 測試迴圈版本
    start = time.time()
    add_with_loop(a, b)
    loop_time = time.time() - start
    
    # 測試向量化版本
    start = time.time()
    add_vectorized(a, b)
    vec_time = time.time() - start
    
    print(f"迴圈時間: {loop_time:.4f}秒")
    print(f"向量化時間: {vec_time:.4f}秒")
    print(f"加速比: {loop_time/vec_time:.2f}x")
`,
        instructions: `
1. 創建一個 5x5 的隨機矩陣（使用 \`np.random.rand()\`）
2. 創建一個 5x5 的單位矩陣（使用 \`np.eye()\`）
3. 計算矩陣乘法，驗證 A @ I = A
4. 實作 \`add_with_loop()\` 使用雙重迴圈相加兩個矩陣
5. 實作 \`add_vectorized()\` 使用 NumPy 的向量化操作
6. 比較兩種方法的執行時間
`,
        expectedBehavior: '向量化版本應該比迴圈版本快至少 10 倍以上',
        hints: [
            '單位矩陣可以用 np.eye(n) 創建',
            '矩陣乘法用 @ 運算符或 np.matmul()',
            '向量化的加法就是直接 a + b，NumPy 會自動處理'
        ]
    },
    {
        id: 'lab-2',
        title: 'Lab 2: 圖像處理 - 矩陣變換',
        moduleId: 'module-1',
        description: '將圖片視為矩陣，透過矩陣變換實現旋轉、縮放、剪切等效果',
        objectives: [
            '理解圖像的矩陣表示',
            '實作 2D 變換矩陣',
            '應用線性變換到圖像上'
        ],
        starterCode: `import numpy as np
from PIL import Image
import matplotlib.pyplot as plt

# TODO 1: 創建旋轉矩陣（逆時針旋轉 theta 度）
def rotation_matrix(theta):
    # theta 是弧度
    # 你的代碼
    pass

# TODO 2: 創建縮放矩陣
def scaling_matrix(sx, sy):
    # sx: x軸縮放, sy: y軸縮放
    # 你的代碼
    pass

# TODO 3: 創建剪切矩陣（水平剪切）
def shear_matrix(shear_x):
    # 你的代碼
    pass

# TODO 4: 應用變換到圖像上
def apply_transform(image_array, transform_matrix):
    # 你的代碼
    pass

# 測試
if __name__ == "__main__":
    # 創建一個簡單的測試圖像（10x10 的棋盤）
    img = np.kron([[1, 0]*4, [0, 1]*4]*4, np.ones((10, 10)))
    
    # 旋轉 45 度
    rot_45 = rotation_matrix(np.pi / 4)
    rotated = apply_transform(img, rot_45)
    
    # 顯示結果
    plt.figure(figsize=(10, 5))
    plt.subplot(1, 2, 1)
    plt.imshow(img, cmap='gray')
    plt.title('原始圖像')
    plt.subplot(1, 2, 2)
    plt.imshow(rotated, cmap='gray')
    plt.title('旋轉 45 度')
    plt.show()
`,
        instructions: `
1. 實作旋轉矩陣：[[cos(θ), -sin(θ)], [sin(θ), cos(θ)]]
2. 實作縮放矩陣：[[sx, 0], [0, sy]]
3. 實作剪切矩陣：[[1, shear_x], [0, 1]]
4. 實作 apply_transform 函數，將變換應用到圖像的每個像素座標上
`,
        expectedBehavior: '應該能正確旋轉、縮放和剪切圖像',
        hints: [
            '旋轉矩陣需要使用 np.cos() 和 np.sin()',
            '記得將角度轉換成弧度',
            '座標變換：new_coords = transform_matrix @ old_coords'
        ]
    },
    {
        id: 'lab-3',
        title: 'Lab 3: 最小平方法 - 房價預測',
        moduleId: 'module-3',
        description: '使用最小平方法實作線性迴歸，預測房價趨勢',
        objectives: [
            '理解最小平方法的幾何意義',
            '實作 Normal Equation',
            '評估模型效能'
        ],
        starterCode: `import numpy as np
import matplotlib.pyplot as plt

# TODO 1: 實作最小平方法
def least_squares(X, y):
    """
    求解 X @ beta = y 的最小平方解
    使用 Normal Equation: beta = (X^T X)^(-1) X^T y
    """
    # 你的代碼
    pass

# TODO 2: 預測函數
def predict(X, beta):
    # 你的代碼
    pass

# TODO 3: 計算均方誤差 (MSE)
def mse(y_true, y_pred):
    # 你的代碼
    pass

# 測試數據（房屋面積 vs 價格）
if __name__ == "__main__":
    # 面積（平方公尺）
    area = np.array([30, 50, 60, 80, 100, 120, 150, 180, 200, 250])
    # 價格（萬元）
    price = np.array([300, 450, 520, 680, 850, 980, 1200, 1400, 1550, 1900])
    
    # 構造設計矩陣 X = [1, area]（加上截距項）
    X = np.column_stack([np.ones(len(area)), area])
    
    # 求解
    beta = least_squares(X, price)
    
    # 預測
    y_pred = predict(X, beta)
    
    # 評估
    error = mse(price, y_pred)
    
    print(f"模型參數: 截距={beta[0]:.2f}, 斜率={beta[1]:.2f}")
    print(f"均方誤差: {error:.2f}")
    
    # 視覺化
    plt.scatter(area, price, label='實際數據')
    plt.plot(area, y_pred, 'r-', label='擬合直線')
    plt.xlabel('面積 (m²)')
    plt.ylabel('價格 (萬元)')
    plt.legend()
    plt.show()
`,
        instructions: `
1. 實作最小平方法求解器，使用 Normal Equation
2. 實作預測函數
3. 實作 MSE 計算函數
4. 分析結果：斜率的經濟意義是什麼？
`,
        expectedBehavior: '應該得到一條很好擬合數據點的直線，MSE 應該很小',
        hints: [
            '使用 np.linalg.inv() 求逆矩陣',
            '或者更穩定的方法：使用 np.linalg.solve()',
            'Normal Equation: beta = (X^T X)^(-1) X^T y'
        ]
    },
    {
        id: 'lab-4',
        title: 'Lab 4: PageRank - 網頁排名演算法',
        moduleId: 'module-4',
        description: '實作簡化版的 Google PageRank 演算法，理解特徵向量的應用',
        objectives: [
            '理解 PageRank 的數學原理',
            '使用冪次法 (Power Iteration) 求特徵向量',
            '分析網頁的重要性排名'
        ],
        starterCode: `import numpy as np

# TODO 1: 構造轉移矩陣
def build_transition_matrix(links, damping=0.85):
    """
    links: 鄰接矩陣，links[i][j] = 1 表示頁面 i 連結到頁面 j
    damping: 阻尼係數（通常是 0.85）
    """
    n = len(links)
    # 你的代碼
    pass

# TODO 2: 使用冪次法求主特徵向量
def power_iteration(matrix, num_iterations=100):
    """
    求矩陣的主特徵向量（最大特徵值對應的特徵向量）
    """
    n = matrix.shape[0]
    # 初始向量（隨機或均勻分佈）
    v = np.ones(n) / n
    
    # 你的代碼
    pass

# 測試：一個簡單的網絡
if __name__ == "__main__":
    # 6 個網頁的連結關係
    # 0 -> 1, 2
    # 1 -> 2
    # 2 -> 0
    # 3 -> 2
    # 4 -> 2, 3
    # 5 -> 4
    links = np.array([
        [0, 1, 1, 0, 0, 0],
        [0, 0, 1, 0, 0, 0],
        [1, 0, 0, 0, 0, 0],
        [0, 0, 1, 0, 0, 0],
        [0, 0, 1, 1, 0, 0],
        [0, 0, 0, 0, 1, 0]
    ])
    
    # 計算 PageRank
    M = build_transition_matrix(links)
    pagerank = power_iteration(M)
    
    # 排名
    ranked = np.argsort(pagerank)[::-1]
    
    print("PageRank 分數:")
    for i, page in enumerate(ranked):
        print(f"第 {i+1} 名: 頁面 {page}, 分數 = {pagerank[page]:.4f}")
`,
        instructions: `
1. 構造轉移矩陣 M，包含阻尼係數
2. 實作冪次法求主特徵向量
3. 分析：為什麼頁面 2 的排名最高？
`,
        expectedBehavior: '應該發現頁面 2 有最高的 PageRank 分數（因為被最多頁面連結）',
        hints: [
            '轉移矩陣：M = d * (鏈接矩陣歸一化) + (1-d) * (1/n)',
            '冪次法：反覆執行 v = M @ v，然後歸一化',
            '通常 20-50 次迭代就會收斂'
        ]
    },
    {
        id: 'lab-5',
        title: 'Lab 5: SVD 圖像壓縮',
        moduleId: 'module-5',
        description: '使用奇異值分解 (SVD) 壓縮圖像，觀察低秩近似的效果',
        objectives: [
            '理解 SVD 的原理與幾何意義',
            '實現圖像的低秩近似',
            '分析壓縮率與圖像品質的權衡'
        ],
        starterCode: `import numpy as np
from PIL import Image
import matplotlib.pyplot as plt

# TODO 1: 實作 SVD 壓縮
def compress_image_svd(image_array, k):
    """
    使用 SVD 保留前 k 個奇異值來壓縮圖像
    image_array: 灰階圖像矩陣
    k: 保留的奇異值數量
    """
    # 使用 np.linalg.svd() 進行 SVD 分解
    # 你的代碼
    pass

# TODO 2: 計算壓縮率
def compression_ratio(original_shape, k):
    """
    計算壓縮率
    原始大小: m * n
    壓縮後大小: k * (m + n + 1)
    """
    # 你的代碼
    pass

# TODO 3: 計算重建誤差
def reconstruction_error(original, compressed):
    """
    計算 Frobenius 範數誤差
    """
    # 你的代碼
    pass

# 測試
if __name__ == "__main__":
    # 創建一個測試圖像（或載入真實圖像）
    # img = Image.open('test.png').convert('L')
    # image_array = np.array(img)
    
    # 使用合成圖像進行測試
    x = np.linspace(0, 10, 200)
    y = np.linspace(0, 10, 200)
    X, Y = np.meshgrid(x, y)
    image_array = np.sin(X) * np.cos(Y) * 255
    
    # 測試不同的 k 值
    k_values = [1, 5, 10, 20, 50]
    
    fig, axes = plt.subplots(2, 3, figsize=(15, 10))
    axes[0, 0].imshow(image_array, cmap='gray')
    axes[0, 0].set_title('原始圖像')
    
    for idx, k in enumerate(k_values):
        compressed = compress_image_svd(image_array, k)
        error = reconstruction_error(image_array, compressed)
        ratio = compression_ratio(image_array.shape, k)
        
        ax = axes[(idx+1)//3, (idx+1)%3]
        ax.imshow(compressed, cmap='gray')
        ax.set_title(f'k={k}, 壓縮率={ratio:.2%}, 誤差={error:.2f}')
    
    plt.tight_layout()
    plt.show()
`,
        instructions: `
1. 使用 np.linalg.svd() 對圖像進行 SVD 分解
2. 保留前 k 個奇異值重建圖像
3. 計算壓縮率：k*(m+n+1) / (m*n)
4. 計算重建誤差（Frobenius 範數）
5. 分析：k 值如何影響圖像品質和壓縮率？
`,
        expectedBehavior: 'k 越大，圖像品質越好但壓縮率越低；k 越小，壓縮率越高但圖像品質下降',
        hints: [
            'SVD: U, S, Vt = np.linalg.svd(A, full_matrices=False)',
            '重建：A_k = U[:, :k] @ np.diag(S[:k]) @ Vt[:k, :]',
            'Frobenius 範數：np.linalg.norm(A - B, "fro")'
        ]
    }
];

export function getLabById(labId: string): Lab | undefined {
    return labs.find(lab => lab.id === labId);
}

export function getLabsByModuleId(moduleId: string): Lab[] {
    return labs.filter(lab => lab.moduleId === moduleId);
}
