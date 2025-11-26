import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const unreplied = searchParams.get('unreplied') === 'true';

    const where: any = {};
    if (unreplied) {
        where.replyContent = null;
    }

    // In a real app, filter by storeId of the logged-in user
    // const session = await auth();
    // if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });
    // where.store = { ownerId: session.user.id };

    // For prototype, just fetch all or filter by unreplied
    const reviews = await prisma.review.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });

    // Map to frontend format if needed, or ensure frontend matches DB
    const formattedReviews = reviews.map((r: any) => ({
        id: r.id,
        author: r.authorName,
        rating: r.rating,
        date: r.createdAt.toISOString().split('T')[0],
        content: r.content,
        replied: !!r.replyContent,
        reply: r.replyContent,
    }));

    return NextResponse.json({ data: formattedReviews });
}

export async function POST(request: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { reviewId, content } = body;

    if (!reviewId || !content) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    try {
        const updatedReview = await prisma.review.update({
            where: { id: reviewId },
            data: {
                replyContent: content,
                repliedAt: new Date(),
                replierId: session.user.id,
            },
        });

        return NextResponse.json({
            reply_id: updatedReview.id, // Just returning ID for now
            status: 'posted',
            posted_at: updatedReview.repliedAt,
        }, { status: 201 });
    } catch (error) {
        console.error("Failed to reply:", error);
        return NextResponse.json({ error: "Failed to reply" }, { status: 500 });
    }
}
