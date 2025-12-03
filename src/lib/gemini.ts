import { GoogleGenerativeAI } from '@google/generative-ai';

if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not set in environment variables');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

/**
 * AI解釋線性代數概念
 */
export async function explainConcept(topic: string): Promise<string> {
    const prompt = `你是一位專精於線性代數的教授，特別擅長用電腦科學的角度解釋概念。
請用繁體中文解釋以下線性代數概念，並包含：
1. 直觀的幾何理解
2. 在電腦科學中的應用（例如：機器學習、圖形學、演算法等）
3. 實際的例子

概念：${topic}

請保持解釋簡潔但深入，約200-300字。`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
}

/**
 * 為實驗練習生成提示
 */
export async function generateHint(labId: string, userCode: string, question: string): Promise<string> {
    const prompt = `你是一位程式設計助教，正在幫助學生完成線性代數的實作練習。

實驗編號：${labId}
問題描述：${question}

學生目前的代碼：
\`\`\`python
${userCode}
\`\`\`

請給予漸進式的提示（不要直接給出答案），幫助學生找出問題或下一步該做什麼。
用繁體中文回答，保持鼓勵性和建設性。`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
}

/**
 * 審查代碼並給予反饋
 */
export async function reviewCode(
    code: string,
    labId: string,
    expectedOutput: string
): Promise<{ feedback: string; score: number }> {
    const prompt = `你是一位專業的程式碼審查員，正在評估學生的線性代數實作練習。

實驗編號：${labId}
預期輸出或行為：${expectedOutput}

學生提交的代碼：
\`\`\`python
${code}
\`\`\`

請評估代碼並提供：
1. 代碼的正確性（是否達成目標）
2. 代碼品質（可讀性、效率、是否使用適當的 NumPy 方法）
3. 建議改進的地方
4. 評分（0-100分）

請用繁體中文回答，並以 JSON 格式返回，格式如下：
{
  "feedback": "詳細的反饋...",
  "score": 85
}`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    try {
        // 嘗試解析 JSON
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return {
                feedback: parsed.feedback || text,
                score: parsed.score || 0
            };
        }
    } catch (e) {
        // 如果解析失敗，返回原始文本
        console.error('Failed to parse AI response:', e);
    }

    return {
        feedback: text,
        score: 0
    };
}
