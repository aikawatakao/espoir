const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('--- データベース読み書き検証開始 ---');
    let success = true;

    try {
        // 1. User作成 (Write)
        const testEmail = `test-rw-${Date.now()}@example.com`;
        console.log(`\n1. ユーザー作成テスト (Write): ${testEmail}`);
        const user = await prisma.user.create({
            data: {
                name: 'RW Test User',
                email: testEmail,
            },
        });
        console.log('✅ ユーザー作成成功:', user.id);

        // 2. User参照 (Read)
        console.log('\n2. ユーザー参照テスト (Read)');
        const readUser = await prisma.user.findUnique({
            where: { id: user.id },
        });
        if (readUser && readUser.email === testEmail) {
            console.log('✅ ユーザー参照成功:', readUser.email);
        } else {
            throw new Error('ユーザー参照失敗');
        }

        // 3. Store作成 (Write)
        console.log('\n3. 店舗作成テスト (Write)');
        const store = await prisma.store.create({
            data: {
                name: 'RW Test Store',
                ownerId: user.id,
            },
        });
        console.log('✅ 店舗作成成功:', store.id);

        // 4. Review作成 (Write)
        console.log('\n4. 口コミ作成テスト (Write)');
        const review = await prisma.review.create({
            data: {
                storeId: store.id,
                authorName: 'Test Reviewer',
                rating: 5,
                content: 'DB書き込みテストです。',
            },
        });
        console.log('✅ 口コミ作成成功:', review.id);

        // 5. Review参照 (Read)
        console.log('\n5. 口コミ参照テスト (Read)');
        const readReview = await prisma.review.findUnique({
            where: { id: review.id },
        });
        if (readReview && readReview.content === 'DB書き込みテストです。') {
            console.log('✅ 口コミ参照成功:', readReview.content);
        } else {
            throw new Error('口コミ参照失敗');
        }

        // Clean up (Delete)
        console.log('\n6. テストデータ削除 (Delete)');
        await prisma.user.delete({
            where: { id: user.id },
        });
        console.log('✅ テストデータ削除成功');

    } catch (error) {
        console.error('❌ エラーが発生しました:', error);
        success = false;
    } finally {
        await prisma.$disconnect();
        console.log('\n--- 検証終了 ---');
        if (success) {
            console.log('結果: 🟢 全てのテストに成功しました。データベースは正常に動作しています。');
        } else {
            console.log('結果: 🔴 一部のテストに失敗しました。');
        }
    }
}

main();
