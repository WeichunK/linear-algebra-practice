import { NextRequest, NextResponse } from 'next/server';
import { reviewCode } from '@/lib/gemini';
import { prisma } from '@/lib/prisma';
import { getLabById } from '@/data/labs';

export async function POST(request: NextRequest) {
    try {
        const { labId, code, userId } = await request.json();

        if (!labId || !code || !userId) {
            return NextResponse.json(
                { error: '請提供完整的提交資訊' },
                { status: 400 }
            );
        }

        const lab = getLabById(labId);
        if (!lab) {
            return NextResponse.json(
                { error: '實驗未找到' },
                { status: 404 }
            );
        }

        // 使用 AI 審查代碼
        const { feedback, score } = await reviewCode(code, labId, lab.expectedBehavior);

        // 儲存提交記錄
        // 首先確保用戶存在
        let user = await prisma.user.findUnique({
            where: { email: `${userId}@demo.com` }
        });

        if (!user) {
            user = await prisma.user.create({
                data: {
                    name: userId,
                    email: `${userId}@demo.com`
                }
            });
        }

        const submission = await prisma.labSubmission.create({
            data: {
                userId: user.id,
                labId,
                code,
                feedback,
                score,
            },
        });

        return NextResponse.json({
            feedback,
            score,
            submissionId: submission.id,
        });
    } catch (error) {
        console.error('提交錯誤:', error);
        return NextResponse.json(
            { error: '提交失敗' },
            { status: 500 }
        );
    }
}
