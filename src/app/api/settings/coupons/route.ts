import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const store = await prisma.store.findUnique({
            where: { ownerId: session.user.id },
            include: { coupons: true },
        });

        if (!store) {
            return NextResponse.json({ error: "Store not found" }, { status: 404 });
        }

        return NextResponse.json(store.coupons);
    } catch (error) {
        console.error("Failed to fetch coupons:", error);
        return NextResponse.json({ error: "Failed to fetch coupons" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { name, probability, expiresAt } = body;

        if (!name || probability === undefined || !expiresAt) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const store = await prisma.store.findUnique({
            where: { ownerId: session.user.id },
        });

        if (!store) {
            return NextResponse.json({ error: "Store not found" }, { status: 404 });
        }

        const coupon = await prisma.coupon.create({
            data: {
                storeId: store.id,
                name,
                probability: parseFloat(probability),
                expiresAt: new Date(expiresAt),
            },
        });

        return NextResponse.json(coupon);
    } catch (error) {
        console.error("Failed to create coupon:", error);
        return NextResponse.json({ error: "Failed to create coupon" }, { status: 500 });
    }
}
