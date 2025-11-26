import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'month';

    // In real app, filter by date based on period
    // const session = await auth();
    // if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });

    try {
        const reviewCount = await prisma.review.count();
        const ratingAgg = await prisma.review.aggregate({
            _avg: { rating: true },
        });
        const avgRating = ratingAgg._avg.rating || 0;

        const unrepliedCount = await prisma.review.count({
            where: { replyContent: null }
        });

        const lowRatingCount = await prisma.review.count({
            where: { rating: { lte: 2 } }
        });

        const replyRate = reviewCount > 0 ? ((reviewCount - unrepliedCount) / reviewCount) * 100 : 0;
        const lowRatingRate = reviewCount > 0 ? (lowRatingCount / reviewCount) * 100 : 0;

        // Mock trend data for now as we don't have enough historical data
        const trend = period === 'week' ? '+5%' : '+12%';

        return NextResponse.json({
            review_count: reviewCount,
            avg_rating: avgRating.toFixed(1),
            unreplied_count: unrepliedCount,
            reply_rate: Math.round(replyRate),
            low_rating_rate: Math.round(lowRatingRate),
            trend: trend,
            period: period,
        });
    } catch (error) {
        console.error("Dashboard data fetch failed:", error);
        return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
    }
}
