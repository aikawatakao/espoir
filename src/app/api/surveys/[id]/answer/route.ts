import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { answers } = body;

        if (!answers) {
            return NextResponse.json({ error: "Answers are required" }, { status: 400 });
        }

        const survey = await prisma.survey.findUnique({
            where: { id },
        });

        if (!survey) {
            return NextResponse.json({ error: "Survey not found" }, { status: 404 });
        }

        await prisma.surveyResponse.create({
            data: {
                surveyId: id,
                answers: JSON.stringify(answers),
            },
        });

        return NextResponse.json({ message: "Answer submitted" }, { status: 201 });
    } catch (error) {
        console.error("Failed to submit answer:", error);
        return NextResponse.json({ error: "Failed to submit answer" }, { status: 500 });
    }
}
