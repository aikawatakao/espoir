const { PrismaClient } = require('@prisma/client')
const path = require('path')

// Force absolute path to prisma/dev.db
const dbPath = path.resolve(__dirname, '../prisma/dev.db')
process.env.DATABASE_URL = `file:${dbPath}`

console.log('DATABASE_URL:', process.env.DATABASE_URL)

const prisma = new PrismaClient()

async function main() {
    try {
        const surveys = await prisma.survey.findMany()
        console.log('Surveys:', surveys)

        const reviews = await prisma.review.findMany()
        console.log('Reviews:', reviews)

        const coupons = await prisma.coupon.findMany()
        console.log('Coupons:', coupons)

        const draws = await prisma.couponDraw.findMany()
        console.log('Draws:', draws)

    } catch (e) {
        console.error('Verification failed:', e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
