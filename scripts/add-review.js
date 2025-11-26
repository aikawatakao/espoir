const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        // Get the first store
        const store = await prisma.store.findFirst();
        if (!store) {
            console.error('Store not found. Please run seed script first.');
            return;
        }

        // Create a new review
        const review = await prisma.review.create({
            data: {
                storeId: store.id,
                authorName: '新規 顧客',
                rating: 4,
                content: '新しく追加された口コミです。サービスがとても良かったです！',
                createdAt: new Date(),
            },
        });

        console.log('✅ 新しい口コミを登録しました:', review);
    } catch (error) {
        console.error('❌ エラーが発生しました:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
