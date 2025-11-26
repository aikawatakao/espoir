import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export const dynamic = 'force-dynamic';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const survey = await prisma.survey.findUnique({
            where: { id },
        });

        if (!survey) {
            return NextResponse.json({ error: "Survey not found" }, { status: 404 });
        }

        // Publicly accessible, so no auth check strictly needed for GET
        // But we might want to limit info if not owner?
        // For now, return title and questions
        return NextResponse.json({
            id: survey.id,
            title: survey.title,
            questions: JSON.parse(survey.questions),
            storeId: survey.storeId,
        });
    } catch (error) {
        console.error("Failed to fetch survey:", error);
        return NextResponse.json({ error: "Failed to fetch survey" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id } = await params;
        const survey = await prisma.survey.findUnique({
            where: { id },
            include: { store: true },
        });

        if (!survey) {
            return NextResponse.json({ error: "Survey not found" }, { status: 404 });
        }

        if (survey.store.ownerId !== session.user.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        await prisma.survey.delete({
            where: { id },
        });

        return NextResponse.json({ message: "Survey deleted" });
    } catch (error) {
        console.error("Failed to delete survey:", error);
        return NextResponse.json({ error: "Failed to delete survey" }, { status: 500 });
    }
}
