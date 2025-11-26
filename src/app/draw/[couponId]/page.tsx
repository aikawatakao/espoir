'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';

export default function DrawPage() {
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<'win' | 'lose' | null>(null);
    const [couponCode, setCouponCode] = useState('');

    const handleDraw = async () => {
        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            // Mock random result
            const isWin = Math.random() > 0.5;
            if (isWin) {
                setResult('win');
                setCouponCode('WIN-1234-5678');
            } else {
                setResult('lose');
            }
        } catch (error) {
            showToast('抽選に失敗しました', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(couponCode);
        showToast('クーポンコードをコピーしました', 'success');
    };

    return (
        <div className={styles.container}>
            <Card className={styles.card}>
                <CardHeader className={styles.header}>
                    <CardTitle className={styles.title}>クーポン抽選</CardTitle>
                    <p className={styles.description}>
                        アンケート回答ありがとうございます！<br />
                        抽選で次回使えるクーポンが当たります。
                    </p>
                </CardHeader>
                <CardContent className={styles.content}>
                    <div className={styles.giftBox}>
                        🎁
                    </div>
                    <Button
                        size="lg"
                        className={styles.drawButton}
                        onClick={handleDraw}
                        isLoading={isLoading}
                        disabled={result !== null}
                    >
                        {result ? '抽選済み' : '抽選する'}
                    </Button>
                </CardContent>
            </Card>

            <Modal
                isOpen={result === 'win'}
                onClose={() => { }}
                title="おめでとうございます！"
                footer={
                    <Button onClick={() => window.close()}>閉じる</Button>
                }
            >
                <div className={styles.resultContent}>
                    <div className={styles.winIcon}>🎉</div>
                    <p className={styles.winText}>当たりです！</p>
                    <div className={styles.codeBox}>
                        <span className={styles.code}>{couponCode}</span>
                        <Button size="sm" variant="secondary" onClick={handleCopy}>コピー</Button>
                    </div>
                    <p className={styles.note}>有効期限: 2025年12月31日</p>
                </div>
            </Modal>

            <Modal
                isOpen={result === 'lose'}
                onClose={() => { }}
                title="残念..."
                footer={
                    <Button onClick={() => window.close()}>閉じる</Button>
                }
            >
                <div className={styles.resultContent}>
                    <div className={styles.loseIcon}>😢</div>
                    <p className={styles.loseText}>今回はハズレです。<br />またの機会をお待ちしております。</p>
                </div>
            </Modal>
        </div>
    );
}
