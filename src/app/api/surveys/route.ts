import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, questions } = body;

    if (!title || !questions) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    try {
        // Ensure store exists for user (create if not)
        // For prototype, we assume user has a store or we create one on the fly
        let store = await prisma.store.findUnique({ where: { ownerId: session.user.id } });
        if (!store) {
            store = await prisma.store.create({
                data: {
                    name: `${session.user.name || 'User'}'s Store`,
                    ownerId: session.user.id,
                }
            });
        }

        const survey = await prisma.survey.create({
            data: {
                title,
                questions: JSON.stringify(questions),
                storeId: store.id,
            },
        });

        return NextResponse.json({
            id: survey.id,
            title: survey.title,
            created_at: survey.createdAt.toISOString(),
        }, { status: 201 });
    } catch (error) {
        console.error("Failed to create survey:", error);
        return NextResponse.json({ error: "Failed to create survey" }, { status: 500 });
    }
}

export async function GET(request: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const store = await prisma.store.findUnique({
            where: { ownerId: session.user.id },
            include: { surveys: { orderBy: { createdAt: 'desc' } } },
        });

        if (!store) {
            return NextResponse.json([]);
        }

        return NextResponse.json(store.surveys);
    } catch (error) {
        console.error("Failed to fetch surveys:", error);
        return NextResponse.json({ error: "Failed to fetch surveys" }, { status: 500 });
    }
}
