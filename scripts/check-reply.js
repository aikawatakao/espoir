const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        const reviews = await prisma.review.findMany({
            where: {
                replyContent: { not: null }
            }
        });
        console.log('Replied reviews:', reviews);
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
