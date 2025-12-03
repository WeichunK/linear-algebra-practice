import { NextRequest, NextResponse } from 'next/server';
import { generateHint } from '@/lib/gemini';

export async function POST(request: NextRequest) {
    try {
        const { labId, code, question } = await request.json();

        if (!labId || !code) {
            return NextResponse.json(
                { error: '請提供實驗 ID 和代碼' },
                { status: 400 }
            );
        }

        const hint = await generateHint(labId, code, question);

        return NextResponse.json({ hint });
    } catch (error) {
        console.error('AI 提示生成錯誤:', error);
        return NextResponse.json(
            { error: '生成提示失敗' },
            { status: 500 }
        );
    }
}
