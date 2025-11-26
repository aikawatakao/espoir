const { PrismaClient } = require('@prisma/client')
const path = require('path')

// Force absolute path to prisma/dev.db
const dbPath = path.resolve(__dirname, '../prisma/dev.db')
process.env.DATABASE_URL = `file:${dbPath}`

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding database...')

    // Clean up
    await prisma.couponDraw.deleteMany()
    await prisma.coupon.deleteMany()
    await prisma.review.deleteMany()
    await prisma.survey.deleteMany()
    await prisma.store.deleteMany()
    await prisma.user.deleteMany()

    // Create User
    const user = await prisma.user.create({
        data: {
            email: 'user@example.com',
            name: 'Demo User',
        }
    })

    // Create Store
    const store = await prisma.store.create({
        data: {
            name: 'Ramen Shop Demo',
            ownerId: user.id,
        }
    })

    // Create Reviews
    await prisma.review.createMany({
        data: [
            {
                storeId: store.id,
                authorName: '田中 太郎',
                rating: 5,
                content: 'とても美味しかったです！また来ます。',
                createdAt: new Date('2025-11-20'),
            },
            {
                storeId: store.id,
                authorName: 'Jane Doe',
                rating: 2,
                content: 'スープがぬるかったのが残念でした。',
                createdAt: new Date('2025-11-19'),
            },
            {
                storeId: store.id,
                authorName: '鈴木 一郎',
                rating: 4,
                content: '接客が良かったです。',
                replyContent: 'ありがとうございます！またのお越しをお待ちしております。',
                repliedAt: new Date('2025-11-18'),
                replierId: user.id,
                createdAt: new Date('2025-11-18'),
            },
        ]
    })

    // Create Coupon
    await prisma.coupon.create({
        data: {
            id: 'test-coupon',
            name: 'Test Coupon',
            probability: 0.5,
            expiresAt: new Date(Date.now() + 86400000 * 30),
            storeId: store.id,
        }
    })

    console.log('Seeding completed.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
