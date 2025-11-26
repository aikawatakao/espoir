'use client';

import React, { useState, useEffect } from 'react';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { ReplyModal } from '@/components/ReplyModal';

export default function ReviewsPage() {
    const [filter, setFilter] = useState<'all' | 'unreplied' | 'low'>('all');
    const [search, setSearch] = useState('');
    const [selectedReview, setSelectedReview] = useState<any | null>(null);
    const [reviews, setReviews] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchReviews = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/reviews');
            const data = await res.json();
            if (data.data) {
                setReviews(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch reviews:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const filteredReviews = reviews.filter((review) => {
        if (filter === 'unreplied' && review.replied) return false;
        if (filter === 'low' && review.rating > 2) return false;
        if (search && !review.content.includes(search) && !review.author.includes(search)) return false;
        return true;
    });

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>口コミ一覧</h1>
                    <p className={styles.subtitle}>お客様からの評価を確認・返信できます</p>
                </div>
            </header>

            <div className={styles.controls}>
                <div className={styles.filters}>
                    <Button
                        variant={filter === 'all' ? 'primary' : 'ghost'}
                        onClick={() => setFilter('all')}
                        size="sm"
                    >
                        すべて
                    </Button>
                    <Button
                        variant={filter === 'unreplied' ? 'primary' : 'ghost'}
                        onClick={() => setFilter('unreplied')}
                        size="sm"
                    >
                        未返信
                    </Button>
                    <Button
                        variant={filter === 'low' ? 'primary' : 'ghost'}
                        onClick={() => setFilter('low')}
                        size="sm"
                    >
                        低評価 (★1-2)
                    </Button>
                </div>
                <div className={styles.search}>
                    <Input
                        placeholder="検索..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className={styles.list}>
                {isLoading ? (
                    <div className="p-4 text-center">読み込み中...</div>
                ) : filteredReviews.length === 0 ? (
                    <div className="p-4 text-center">口コミがありません</div>
                ) : (
                    filteredReviews.map((review) => (
                        <Card key={review.id} className={styles.reviewCard}>
                            <CardContent className={styles.reviewContent}>
                                <div className={styles.reviewHeader}>
                                    <div className={styles.authorInfo}>
                                        <span className={styles.author}>{review.author}</span>
                                        <span className={styles.date}>{review.date}</span>
                                    </div>
                                    <div className={styles.rating}>
                                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                    </div>
                                </div>
                                <p className={styles.reviewText}>{review.content}</p>
                                <div className={styles.reviewFooter}>
                                    {review.replied ? (
                                        <div className="flex flex-col gap-2 w-full">
                                            <Badge variant="secondary">返信済み</Badge>
                                            <div className="bg-gray-50 p-3 rounded text-sm text-gray-600">
                                                <strong>返信:</strong> {review.reply}
                                            </div>
                                        </div>
                                    ) : (
                                        <Button size="sm" onClick={() => setSelectedReview(review)}>
                                            AIで返信案を作成
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

            {selectedReview && (
                <ReplyModal
                    isOpen={!!selectedReview}
                    onClose={() => setSelectedReview(null)}
                    review={selectedReview}
                    onReplied={() => {
                        setSelectedReview(null);
                        fetchReviews();
                    }}
                />
            )}
        </div>
    );
}
