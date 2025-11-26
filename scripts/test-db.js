try {
    const prismaLib = require('@prisma/client')
    console.log('Prisma Lib:', prismaLib)
    const { PrismaClient } = prismaLib
    console.log('PrismaClient:', PrismaClient)

    if (!PrismaClient) {
        console.error('PrismaClient is undefined')
        process.exit(1)
    }

    const prisma = new PrismaClient()

    prisma.user.count().then(count => {
        console.log(`Successfully connected. User count: ${count}`)
        prisma.$disconnect()
    }).catch(e => {
        console.error('Connection failed:', e)
        process.exit(1)
    })

} catch (e) {
    console.error('Script failed:', e)
}
