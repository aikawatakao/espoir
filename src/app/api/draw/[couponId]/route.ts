import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ couponId: string }> }
) {
  const { couponId } = await params;

  try {
    // Verify coupon exists
    // For prototype, we might not have seeded coupons, so we check if it exists or mock it if ID is 'test-coupon'
    let coupon = await prisma.coupon.findUnique({ where: { id: couponId } });

    // Fallback for test/demo if no coupon in DB yet
    if (!coupon && couponId === 'test-coupon') {
      // Create a dummy coupon for testing
      // We need a store first. We'll find ANY store or create a dummy one.
      let store = await prisma.store.findFirst();
      if (!store) {
        // Create dummy user and store if absolutely empty
        // This is a bit hacky but good for "just works" prototype
        const user = await prisma.user.create({ data: { email: 'demo@example.com' } });
        store = await prisma.store.create({ data: { name: 'Demo Store', ownerId: user.id } });
      }

      coupon = await prisma.coupon.create({
        data: {
          id: 'test-coupon',
          name: 'Test Coupon',
          probability: 0.5,
          expiresAt: new Date(Date.now() + 86400000), // 1 day
          storeId: store.id
        }
      });
    }

    if (!coupon) {
      return NextResponse.json({ error: "Coupon not found" }, { status: 404 });
    }

    // Draw logic
    const isWin = Math.random() < coupon.probability;
    const code = isWin ? `WIN-${coupon.id}-${Date.now().toString().slice(-4)}` : null;

    await prisma.couponDraw.create({
      data: {
        couponId: coupon.id,
        isWin,
        code,
      }
    });

    return NextResponse.json({
      result: isWin ? 'win' : 'lose',
      coupon_code: code,
      drawn_at: new Date().toISOString(),
    });

  } catch (error) {
    console.error("Draw failed:", error);
    return NextResponse.json({ error: "Draw failed" }, { status: 500 });
  }
}
