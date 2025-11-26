'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';

export default function DashboardPage() {
    const router = useRouter();
    const [metrics, setMetrics] = React.useState({
        reviewCount: 0,
        avgRating: 0,
        lowRatingRate: 0,
        replyRate: 0,
        unrepliedCount: 0
    });

    React.useEffect(() => {
        const fetchMetrics = async () => {
            try {
                const res = await fetch('/api/dashboard/snapshot');
                const data = await res.json();
                if (data) {
                    setMetrics({
                        reviewCount: Number(data.review_count || 0),
                        avgRating: Number(data.avg_rating || 0),
                        lowRatingRate: Number(data.low_rating_rate || 0),
                        replyRate: Number(data.reply_rate || 0),
                        unrepliedCount: Number(data.unreplied_count || 0)
                    });
                }
            } catch (error) {
                console.error('Failed to fetch dashboard metrics:', error);
            }
        };
        fetchMetrics();
    }, []);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>ダッシュボード</h1>
                    <p className={styles.subtitle}>店舗の最新状況を確認しましょう</p>
                </div>
                <div className={styles.actions}>
                    <Select
                        options={[
                            { label: '直近30日', value: '30d' },
                            { label: '今月', value: 'month' },
                            { label: '全期間', value: 'all' },
                        ]}
                        className={styles.periodSelect}
                    />
                    <Button>更新</Button>
                </div>
            </header>

            <div className={styles.grid}>
                <Card>
                    <CardHeader className={styles.cardHeader}>
                        <CardTitle className={styles.cardTitle}>口コミ件数</CardTitle>
                        <span className={styles.icon}>💬</span>
                    </CardHeader>
                    <CardContent>
                        <div className={styles.metric}>{metrics.reviewCount}</div>
                        <p className={styles.trend}>
                            <span className={styles.up}>↑ 12%</span> 先月比
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className={styles.cardHeader}>
                        <CardTitle className={styles.cardTitle}>平均評価</CardTitle>
                        <span className={styles.icon}>⭐</span>
                    </CardHeader>
                    <CardContent>
                        <div className={styles.metric}>{metrics.avgRating.toFixed(1)}</div>
                        <div className={styles.stars}>
                            {'★'.repeat(Math.round(metrics.avgRating))}{'☆'.repeat(5 - Math.round(metrics.avgRating))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className={styles.cardHeader}>
                        <CardTitle className={styles.cardTitle}>低評価率 (★1-2)</CardTitle>
                        <span className={styles.icon}>⚠️</span>
                    </CardHeader>
                    <CardContent>
                        <div className={styles.metric}>{metrics.lowRatingRate}%</div>
                        <Badge variant="success">健全</Badge>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className={styles.cardHeader}>
                        <CardTitle className={styles.cardTitle}>返信率</CardTitle>
                        <span className={styles.icon}>↩️</span>
                    </CardHeader>
                    <CardContent>
                        <div className={styles.metric}>{metrics.replyRate}%</div>
                        <p className={styles.subtext}>未返信: {metrics.unrepliedCount}件</p>
                    </CardContent>
                </Card>
            </div>

            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2>アクション</h2>
                </div>
                <div className={styles.actionGrid}>
                    <Button size="lg" className={styles.actionButton} onClick={() => router.push('/reviews')}>
                        新着の口コミを見る
                    </Button>
                    <Button size="lg" variant="secondary" className={styles.actionButton} onClick={() => router.push('/surveys/create')}>
                        新しいアンケートを作成
                    </Button>
                </div>
            </div>
        </div>
    );
}
