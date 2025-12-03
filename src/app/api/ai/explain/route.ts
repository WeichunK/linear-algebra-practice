import { NextRequest, NextResponse } from 'next/server';
import { explainConcept } from '@/lib/gemini';

export async function POST(request: NextRequest) {
    try {
        const { topic } = await request.json();

        if (!topic) {
            return NextResponse.json(
                { error: '請提供要解釋的主題' },
                { status: 400 }
            );
        }

        const explanation = await explainConcept(topic);

        return NextResponse.json({ explanation });
    } catch (error) {
        console.error('AI 解釋錯誤:', error);
        return NextResponse.json(
            { error: 'AI 解釋失敗' },
            { status: 500 }
        );
    }
}
